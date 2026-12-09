import type { BrowserContext } from 'patchright';
import { i18n } from './i18n';
import type { PatchrightPage, WithPageOptions } from './types';

type SessionHost = {
  isBrowserConnected(): boolean;
  openContext(opts: WithPageOptions): Promise<BrowserContext>;
  closeContextQuietly(context: BrowserContext): Promise<void>;
  close(): Promise<void>;
};

type BrowserSessionInit = {
  page: PatchrightPage;
  context: BrowserContext;
  opts: WithPageOptions;
  host: SessionHost;
};

/** `createSession` 返回的会话。对外是 `page`、`ensurePage()` 和 `close()`。 */
export class BrowserSession {
  private _page: PatchrightPage;
  private _context: BrowserContext;
  private _opts: WithPageOptions;
  private _host: SessionHost;
  private _ended = false;
  private _pageClosed = false;
  private _contextClosed = false;
  private _rebuild: Promise<PatchrightPage> | null = null;

  /** `createSession` 创建会话时调用。 */
  constructor(init: BrowserSessionInit) {
    this._opts = init.opts;
    this._host = init.host;
    this._page = init.page;
    this._context = init.context;
    this.watchPage(init.page);
    this.watchContext(init.context);
  }

  /** 当前 Page。可能已关闭；操作用 `ensurePage()` 的返回值。 */
  get page(): PatchrightPage {
    return this._page;
  }

  /**
   * 返回可用的 Page，并写回 `page`。
   * Page 还在则直接返回；只是 Page 关了则在原 Context 里新开。
   * Context 或 Browser 没了则按 `createSession` 的选项重建。名额不变。
   * 已 `close()` 时抛错。
   */
  async ensurePage(): Promise<PatchrightPage> {
    if (this._ended) throw new Error(i18n.t('session_ended'));
    if (this.pageUsable()) return this._page;
    const rebuilding = (this._rebuild ??= this.rebuild().finally(() => {
      this._rebuild = null;
    }));
    return rebuilding;
  }

  /**
   * 关闭会话并释放名额。重复调用会 warn；服务已销毁后再调用则直接返回。
   * 业务 `onDestroy` 里直接调用，不经过 `services` 代理。
   */
  close(): Promise<void> {
    return this._host.close();
  }

  /** 当前 Context。包内用 `session['context']()` 调用。 */
  protected context(): BrowserContext {
    return this._context;
  }

  /** 标记结束，避免关闭过程中 `ensurePage` 再重建。包内用 `session['end']()` 调用。 */
  protected end(): void {
    this._ended = true;
  }

  private watchPage(page: PatchrightPage): void {
    this._page = page;
    this._pageClosed = page.isClosed();
    page.once('close', () => {
      if (this._page !== page) return;
      this._pageClosed = true;
    });
  }

  private watchContext(context: BrowserContext): void {
    this._context = context;
    this._contextClosed = false;
    context.once('close', () => {
      if (this._context !== context) return;
      this._contextClosed = true;
      this._pageClosed = true;
    });
  }

  private pageUsable(): boolean {
    return (
      !this._ended &&
      !this._pageClosed &&
      !this._contextClosed &&
      !this._page.isClosed() &&
      this._host.isBrowserConnected()
    );
  }

  private async rebuild(): Promise<PatchrightPage> {
    if (this._ended) throw new Error(i18n.t('session_ended'));

    const browserDown = !this._host.isBrowserConnected();
    if (this._contextClosed || browserDown) {
      if (!this._contextClosed) await this._host.closeContextQuietly(this._context);
      if (this._ended) throw new Error(i18n.t('session_ended'));
      const context = await this._host.openContext(this._opts);
      if (this._ended) {
        await this._host.closeContextQuietly(context);
        throw new Error(i18n.t('session_ended'));
      }
      this.watchContext(context);
      this._pageClosed = true;
    }

    if (this._pageClosed || this._page.isClosed()) {
      const page = await this._context.newPage();
      if (this._ended) {
        await page.close().catch(() => undefined);
        throw new Error(i18n.t('session_ended'));
      }
      this.watchPage(page);
    }

    return this._page;
  }
}
