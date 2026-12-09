import { parseDuration, Service, sleep } from '@aomex/common';
import { raceWithTimeout } from '@aomex/internal-tools';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { chromium, type Browser, type BrowserContext } from 'patchright';
import { i18n } from './i18n';
import { BrowserSession } from './session';
import type {
  CreatePatchrightServiceOptions,
  PatchrightPage,
  PatchrightServiceStats,
  PatchrightViewport,
  WithPageOptions,
} from './types';
import { toPatchrightProxy } from './utils';

/** Xvfb 在未指定 viewport 时的屏幕尺寸（仅虚拟显示，不注入到 Context） */
const XVFB_FALLBACK_SIZE: PatchrightViewport = { width: 1920, height: 1080 };

const DEFAULT_LAUNCH_ARGS = [
  '--disable-gpu',
  '--disable-dev-shm-usage',
  '--disable-setuid-sandbox',
  '--no-sandbox',
  '--disable-infobars',
  '--no-first-run',
  '--no-zygote',
];

/** `createPatchrightService` 返回类的实例公开 API */
export type PatchrightService = Service & {
  /**
   * 长期持有：返回 `BrowserSession`。用 `ensurePage()` 取可用 Page。
   * 占 `maxConcurrent` 名额，并阻止 `idleTimeout` 回收 Browser，直到 `session.close()`。
   * 业务 `onDestroy` 里直接 `session.close()`，不经过 `services` 代理。
   */
  createSession(opts?: WithPageOptions): Promise<BrowserSession>;
  /** 单次任务：内部 `createSession`，结束时 `session.close()`，不关 Browser。 */
  withPage<T>(
    opts: WithPageOptions,
    onHandle: (page: PatchrightPage, context: BrowserContext) => Promise<T>,
  ): Promise<T>;
  /** 当前并发占用与 Browser 连接状态 */
  getStats(): PatchrightServiceStats;
};

export type PatchrightServiceCtor = new () => PatchrightService;

/**
 * 创建 Patchright Browser Service 子类（底层为 [Patchright](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright)）。
 *
 * - `onInit`：启动唯一 Chromium 进程
 * - `withPage`：单次任务，结束后自动关 Context
 * - `createSession` / `session.close()`：长期持有。调用方用完自己 `close()`。`ensurePage` 在页面失效时重建
 * - `getStats`：并发占用与 Browser 连接状态
 * - `idleTimeout`：空闲且无进行中会话时关闭 Browser；下次再启
 * - `maxConcurrent`：同时会话上限，超出排队
 * - `onDestroy`：等 `session.close()` 和进行中的 `withPage` 结束后再关 Browser；超时则强杀
 *
 * 站点点击流等业务逻辑请放在业务 Service，不要塞进本类。
 */
export function createPatchrightService(
  opts: CreatePatchrightServiceOptions,
): PatchrightServiceCtor {
  const headless = opts.headless ?? true;
  /** 未传 → `null`（跟随窗口）；显式传对象则固定视口 */
  const viewport = opts.viewport === undefined ? null : opts.viewport;
  const timezoneId = opts.timezoneId;
  const locale = opts.locale;
  const defaultTimeoutMs = parseDuration(opts.defaultTimeout ?? '2 minutes');
  const closeTimeoutMs = parseDuration(opts.closeTimeout ?? '10 seconds');
  const idleTimeoutMs = parseDuration(opts.idleTimeout);
  const maxConcurrent = opts.maxConcurrent;
  if (maxConcurrent != null && (!Number.isInteger(maxConcurrent) || maxConcurrent < 1)) {
    throw new Error(i18n.t('max_concurrent_invalid'));
  }

  return class PatchrightService extends Service {
    protected _browser: Browser | null = null;
    /** 进行中的会话数（含未 close 的 createSession）；>0 时禁止 idle 关闭 */
    protected _active = 0;
    /** 尚未 `close()` 的句柄 */
    protected _sessions = new Set<BrowserSession>();
    /** `maxConcurrent` 排队等待者 */
    protected _waiters: Array<() => void> = [];
    protected _idleTimer: ReturnType<typeof setTimeout> | null = null;
    /** close / launch 互斥队列 */
    protected _mutex: Promise<unknown> = Promise.resolve();
    /** 是否已调用 `onDestroy`；避免多次重复关闭 */
    protected _destroyed = false;
    /** 关停时等租约结束 */
    protected _drain: (() => void) | null = null;

    protected override async onInit(): Promise<void> {
      if (!headless) {
        await this.ensureDisplay();
      }
      await this.runExclusive(async () => {
        this._browser = await this.launchBrowser();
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
      const { args: extraArgs, ...launchRest } = opts.launch ?? {};
      return chromium.launch({
        ...launchRest,
        channel: 'chrome',
        headless,
        // Patchright 默认在 SIGINT / SIGTERM / SIGHUP 里立刻关掉浏览器。
        // 这会赶在 aomex 排空请求、调用 onDestroy 之前打断进行中的 withPage，
        // 且与 browser.close() 叠成第二次 gracefullyClose，进程被直接 SIGKILL。
        handleSIGINT: false,
        handleSIGTERM: false,
        handleSIGHUP: false,
        args: [
          ...DEFAULT_LAUNCH_ARGS,
          ...(viewport ? [`--window-size=${viewport.width},${viewport.height}`] : []),
          ...(extraArgs ?? []),
        ],
      });
    }

    /**
     * 占用一个并发名额（`_active++`）；达到 `maxConcurrent` 时排队。
     */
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

    /**
     * 确保 Browser 可用（互斥）；idle 关闭或断开后会重新 launch。
     */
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
      const { proxy: proxyOpt, cookies, ...contextOpts } = pageOpts;
      const proxy = toPatchrightProxy(proxyOpt);

      const context = await browser.newContext({
        viewport,
        ignoreHTTPSErrors: true,
        ...(locale ? { locale } : null),
        ...(timezoneId ? { timezoneId } : null),
        ...(opts.userAgent ? { userAgent: opts.userAgent } : null),
        ...contextOpts,
        ...(proxy ? { proxy } : null),
      });

      context.setDefaultTimeout(defaultTimeoutMs);
      context.setDefaultNavigationTimeout(defaultTimeoutMs);

      if (cookies?.length) {
        await context.addCookies(cookies);
      }
      return context;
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
      onHandle: (page: PatchrightPage, context: BrowserContext) => Promise<T>,
    ): Promise<T> {
      const session = await this.createSession(pageOpts);
      try {
        return await onHandle(session.page, session['context']());
      } finally {
        await this.closeSession(session);
      }
    }

    getStats(): PatchrightServiceStats {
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

    /**
     * Linux 无头服务器上跑有界面 Chromium 时，若无 `DISPLAY` 则尝试启动 Xvfb。
     * 需镜像已安装 `xvfb`。
     */
    protected async ensureDisplay(): Promise<void> {
      if (process.env['DISPLAY'] || process.platform !== 'linux') return;

      const XVFB_DISPLAY_NUM = 99;
      const display = `:${XVFB_DISPLAY_NUM}`;
      const socketPath = path.join(tmpdir(), '.X11-unix', `X${XVFB_DISPLAY_NUM}`);

      if (existsSync(socketPath)) {
        process.env['DISPLAY'] = display;
        return;
      }

      const { width, height } = viewport ?? XVFB_FALLBACK_SIZE;
      const xvfb = spawn(
        'Xvfb',
        [display, '-screen', '0', `${width}x${height}x24`, '-nolisten', 'tcp'],
        { stdio: 'ignore' },
      );

      await new Promise<void>((resolve, reject) => {
        xvfb.once('error', reject);
        xvfb.once('exit', (code) => {
          if (code !== null && code !== 0) {
            reject(new Error(i18n.t('xvfb_exited', { code: String(code) })));
          }
        });

        const waitReady = async () => {
          for (let i = 0; i < 40; i++) {
            if (existsSync(socketPath)) {
              process.env['DISPLAY'] = display;
              resolve();
              return;
            }
            await sleep(50);
          }
          reject(new Error(i18n.t('xvfb_start_failed')));
        };

        void waitReady();
      });
    }

    protected forceKillBrowser(browser: Browser): void {
      try {
        // patchright 类型上 Browser.process 偶发缺失；运行时 chromium.launch 实例有此方法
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
