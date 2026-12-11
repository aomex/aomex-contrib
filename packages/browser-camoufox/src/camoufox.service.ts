import { parseDuration, Service } from '@aomex/common';
import { raceWithTimeout } from '@aomex/internal-tools';
import { Camoufox, NewContext } from 'camoufox';
import type { Browser, BrowserContext } from 'playwright-core';
import {
  buildBypassAntiDebugScript,
  resolveBypassAntiDebug,
} from '@aomex-contrib/browser-common';
import { i18n } from './i18n';
import { BrowserSession } from './session';
import type {
  CamoufoxPage,
  CamoufoxServiceStats,
  CreateCamoufoxServiceOptions,
  WithPageOptions,
} from './types';
import { resolveCamoufoxHeadless, toCamoufoxProxy } from './utils';
import { startVirtualDisplay, stopVirtualDisplay, type VirtualDisplay } from './xvfb';

/** `createCamoufoxService` 返回类的实例公开 API */
export type CamoufoxService = Service & {
  /**
   * 长期持有：返回 `BrowserSession`。用 `ensurePage()` 取可用 Page。
   * 占 `maxConcurrent` 名额，并阻止 `idleTimeout` 回收 Browser，直到 `session.close()`。
   * 业务 `onDestroy` 里直接 `session.close()`，不经过 `services` 代理。
   */
  createSession(opts?: WithPageOptions): Promise<BrowserSession>;
  /** 单次任务：内部 `createSession`，结束时 `session.close()`，不关 Browser。 */
  withPage<T>(
    opts: WithPageOptions,
    onHandle: (page: CamoufoxPage, context: BrowserContext) => Promise<T>,
  ): Promise<T>;
  /** 当前并发占用与 Browser 连接状态 */
  getStats(): CamoufoxServiceStats;
};

export type CamoufoxServiceCtor = new () => CamoufoxService;

/**
 * 创建 Camoufox Browser Service 子类。
 *
 * - `onInit`：启动唯一 Camoufox（Firefox）进程
 * - `withPage`：单次任务；每次 `NewContext` 换身份，结束后关 Context
 * - `createSession` / `session.close()`：长期持有。调用方用完自己 `close()`。`ensurePage` 在页面失效时重建
 * - 有 `proxy` 时由 Camoufox 按出口对齐地域指纹（不暴露 geoip/os/UA 等）
 * - `idleTimeout` / `maxConcurrent` / `onDestroy` 与 patchright 包同语义
 */
export function createCamoufoxService(
  opts: CreateCamoufoxServiceOptions,
): CamoufoxServiceCtor {
  const headlessOpt = opts.headless ?? false;
  const humanize = opts.humanize ?? true;
  const defaultTimeoutMs = parseDuration(opts.defaultTimeout ?? '2 minutes');
  const closeTimeoutMs = parseDuration(opts.closeTimeout ?? '10 seconds');
  const idleTimeoutMs = parseDuration(opts.idleTimeout);
  const maxConcurrent = opts.maxConcurrent;
  if (maxConcurrent != null && (!Number.isInteger(maxConcurrent) || maxConcurrent < 1)) {
    throw new Error(i18n.t('max_concurrent_invalid'));
  }

  return class CamoufoxService extends Service {
    protected _browser: Browser | null = null;
    protected _active = 0;
    protected _sessions = new Set<BrowserSession>();
    protected _waiters: Array<() => void> = [];
    protected _idleTimer: ReturnType<typeof setTimeout> | null = null;
    protected _mutex: Promise<unknown> = Promise.resolve();
    protected _destroyed = false;
    /** 关停时等租约结束 */
    protected _drain: (() => void) | null = null;
    /** 本进程独占的 Xvfb。有外部 `DISPLAY` 或无头时保持 null。 */
    protected _virtualDisplay: VirtualDisplay | null = null;

    protected override async onInit(): Promise<void> {
      await this.runExclusive(async () => {
        try {
          this._browser = await this.launchBrowser();
        } catch (error) {
          // onInit 失败时框架不调用 onDestroy，这里把已经拉起的 Xvfb 收掉。
          this.releaseDisplay();
          throw error;
        }
      });
      this.scheduleIdleClose();
    }

    protected override async onDestroy(): Promise<void> {
      this._destroyed = true;
      this.clearIdleTimer();
      this.wakeAllWaiters();
      await this.waitForLeases();
      await this.runExclusive(async () => {
        await this.closeBrowser();
      });
      // 浏览器已经关掉，最后再收这一份 Xvfb。
      this.releaseDisplay();
    }

    protected runExclusive<T>(fn: () => Promise<T>): Promise<T> {
      const run = this._mutex.then(fn, fn);
      this._mutex = run.then(
        () => undefined,
        () => undefined,
      );
      return run;
    }

    protected async launchBrowser(): Promise<Browser> {
      const display = await this.prepareDisplay();
      return Camoufox({
        // 有本包拉起的显示时仍是有头，但把显示号交给 Camoufox，避免它再起一份并使用 setpriv。
        headless: resolveCamoufoxHeadless(headlessOpt),
        ...(display ? { virtual_display: display } : null),
        humanize,
        handleSIGINT: false,
        handleSIGTERM: false,
        handleSIGHUP: false,
      }) as Promise<Browser>;
    }

    /**
     * Linux、有头、且没有外部 `DISPLAY` 时，拉起本进程独占的 1×1 Xvfb。
     * 返回交给 Camoufox 的 `virtual_display`；沿用外部环境时返回 null。
     */
    protected async prepareDisplay(): Promise<string | null> {
      if (headlessOpt || process.platform !== 'linux') return null;
      if (process.env['DISPLAY']) return null;

      const current = this._virtualDisplay;
      if (current && current.proc.exitCode === null && current.proc.signalCode === null) {
        return current.display;
      }
      if (current) {
        this._virtualDisplay = null;
        stopVirtualDisplay(current);
      }

      this._virtualDisplay = await startVirtualDisplay();
      return this._virtualDisplay.display;
    }

    protected releaseDisplay(): void {
      const current = this._virtualDisplay;
      this._virtualDisplay = null;
      if (current) stopVirtualDisplay(current);
    }

    protected async acquireSlot(): Promise<void> {
      for (;;) {
        if (this._destroyed) {
          throw new Error(i18n.t('browser_not_ready'));
        }
        if (maxConcurrent == null || this._active < maxConcurrent) {
          this._active += 1;
          this.clearIdleTimer();
          return;
        }
        await new Promise<void>((resolve) => {
          this._waiters.push(resolve);
        });
      }
    }

    protected releaseSlot(): void {
      this._active = Math.max(0, this._active - 1);
      const next = this._waiters.shift();
      next?.();
      if (this._active === 0) {
        this.scheduleIdleClose();
      }
      this.noteLeaseSettled();
    }

    protected wakeAllWaiters(): void {
      const waiters = this._waiters.splice(0);
      for (const wake of waiters) wake();
    }

    /** 等 `createSession` / `withPage` 的租约由调用方结束。关停时不主动关这些会话。 */
    protected waitForLeases(): Promise<void> {
      if (this._active === 0 && this._sessions.size === 0) return Promise.resolve();
      return new Promise((resolve) => {
        this._drain = resolve;
      });
    }

    protected noteLeaseSettled(): void {
      if (!this._destroyed || this._active > 0 || this._sessions.size > 0) return;
      const wake = this._drain;
      this._drain = null;
      wake?.();
    }

    protected async ensureBrowser(): Promise<Browser> {
      return this.runExclusive(async () => {
        if (this._destroyed) {
          throw new Error(i18n.t('browser_not_ready'));
        }
        this.clearIdleTimer();
        if (!this._browser?.isConnected()) {
          this._browser = await this.launchBrowser();
        }
        return this.requireBrowser();
      });
    }

    protected clearIdleTimer(): void {
      if (this._idleTimer) {
        clearTimeout(this._idleTimer);
        this._idleTimer = null;
      }
    }

    protected scheduleIdleClose(): void {
      if (idleTimeoutMs == null || this._destroyed) return;
      this.clearIdleTimer();
      this._idleTimer = setTimeout(() => {
        void this.runExclusive(async () => {
          if (this._destroyed || this._active > 0 || !this._browser) return;
          await this.closeBrowser();
        });
      }, idleTimeoutMs);
      this._idleTimer.unref?.();
    }

    protected async openContext(pageOpts: WithPageOptions): Promise<BrowserContext> {
      const browser = await this.ensureBrowser();
      const proxy = toCamoufoxProxy(pageOpts.proxy);
      const context = await NewContext(browser, {
        ...(proxy ? { proxy } : null),
      });

      try {
        context.setDefaultTimeout(defaultTimeoutMs);
        context.setDefaultNavigationTimeout(defaultTimeoutMs);

        const bypassAntiDebug = resolveBypassAntiDebug(pageOpts.bypassAntiDebug);
        if (bypassAntiDebug) {
          await context.addInitScript(buildBypassAntiDebugScript(bypassAntiDebug));
        }

        if (pageOpts.cookies?.length) {
          await context.addCookies(pageOpts.cookies);
        }
        return context;
      } catch (error) {
        // 失败发生在返回之前，调用方拿不到 Context，这里关掉以免挂在 Browser 上
        await this.closeContextQuietly(context);
        throw error;
      }
    }

    async createSession(pageOpts: WithPageOptions = {}): Promise<BrowserSession> {
      await this.acquireSlot();
      /** 已创建但尚未登记的 Context；失败时由本方法关掉 */
      let context: BrowserContext | undefined;
      try {
        context = await this.openContext(pageOpts);
        const page = await context.newPage();
        let session!: BrowserSession;
        session = new BrowserSession({
          page,
          context,
          opts: pageOpts,
          host: {
            isBrowserConnected: () => !!this._browser?.isConnected(),
            openContext: (opts) => this.openContext(opts),
            closeContextQuietly: (ctx) => this.closeContextQuietly(ctx),
            close: () => this.closeSession(session),
          },
        });
        this._sessions.add(session);
        context = undefined;
        return session;
      } catch (error) {
        if (context) await this.closeContextQuietly(context);
        this.releaseSlot();
        throw error;
      }
    }

    protected async closeSession(session: BrowserSession): Promise<void> {
      if (!this._sessions.delete(session)) {
        // 关停后，调用方再关已经关掉的会话则静默
        if (this._destroyed) return;
        this.warn(i18n.t('session_unknown'));
        return;
      }
      session['end']();
      await this.closeContextQuietly(session['context']());
      this.releaseSlot();
    }

    async withPage<T>(
      pageOpts: WithPageOptions,
      onHandle: (page: CamoufoxPage, context: BrowserContext) => Promise<T>,
    ): Promise<T> {
      const session = await this.createSession(pageOpts);
      try {
        return await onHandle(session.page, session['context']());
      } finally {
        await this.closeSession(session);
      }
    }

    getStats(): CamoufoxServiceStats {
      return {
        active: this._active,
        waiting: this._waiters.length,
        connected: !!this._browser?.isConnected(),
      };
    }

    /** 关闭 Browser；超时则强杀。会话须已由调用方结束。调用方需已持有互斥（或确认无并发）。 */
    protected async closeBrowser(): Promise<void> {
      const browser = this._browser;
      if (!browser) return;

      this._browser = null;
      try {
        await raceWithTimeout(
          [browser.close()],
          closeTimeoutMs,
          i18n.t('close_browser_timeout'),
        );
      } catch (error) {
        this.warn(
          i18n.t('close_browser_failed', {
            message: (error as Error).message,
          }),
        );
        this.forceKillBrowser(browser);
      }
    }

    protected requireBrowser(): Browser {
      const browser = this._browser;
      if (!browser?.isConnected()) {
        throw new Error(i18n.t('browser_not_ready'));
      }
      return browser;
    }

    protected warn(message: string): void {
      opts.logger.warn(message);
    }

    protected forceKillBrowser(browser: Browser): void {
      try {
        const proc = (
          browser as Browser & {
            process?: () => {
              kill: (signal?: NodeJS.Signals) => boolean;
              killed?: boolean;
              pid?: number;
            } | null;
          }
        ).process?.();
        if (proc && !proc.killed) {
          proc.kill('SIGKILL');
          this.warn(i18n.t('force_kill_browser', { pid: String(proc.pid ?? '') }));
        }
      } catch (error) {
        this.warn(i18n.t('force_kill_failed', { message: (error as Error).message }));
      }
    }

    protected async closeContextQuietly(context: BrowserContext): Promise<void> {
      try {
        await raceWithTimeout(
          [context.close()],
          closeTimeoutMs,
          i18n.t('close_context_timeout'),
        );
      } catch (error) {
        this.warn(
          i18n.t('close_context_failed', {
            message: (error as Error).message,
          }),
        );
      }
    }
  };
}
