/** Session 依赖的 Page 最小形状（Playwright / Patchright 均满足） */
export type BrowserSessionPage = {
  isClosed(): boolean;
  once(event: 'close', listener: () => void): unknown;
  close(): Promise<unknown>;
};

/** Session 依赖的 Context 最小形状 */
export type BrowserSessionContext<TPage extends BrowserSessionPage = BrowserSessionPage> =
  {
    once(event: 'close', listener: () => void): unknown;
    newPage(): Promise<TPage>;
  };

export type BrowserSessionHost<TContext, TOpts> = {
  isBrowserConnected(): boolean;
  openContext(opts: TOpts): Promise<TContext>;
  closeContextQuietly(context: TContext): Promise<void>;
  close(): Promise<void>;
};

export type BrowserSessionInit<
  TPage extends BrowserSessionPage,
  TContext extends BrowserSessionContext<TPage>,
  TOpts,
> = {
  page: TPage;
  context: TContext;
  opts: TOpts;
  host: BrowserSessionHost<TContext, TOpts>;
  /** 会话已结束后 `ensurePage` 抛出的错误（由各包注入 i18n） */
  getSessionEndedError: () => Error;
};

/** `createSession` 返回的会话。对外是 `page`、`ensurePage()` 和 `close()`。 */
export class BrowserSession<
  TPage extends BrowserSessionPage = BrowserSessionPage,
  TContext extends BrowserSessionContext<TPage> = BrowserSessionContext<TPage>,
  TOpts = unknown,
> {
  private _page: TPage;
  private _context: TContext;
  private _opts: TOpts;
  private _host: BrowserSessionHost<TContext, TOpts>;
  private _getSessionEndedError: () => Error;
  private _ended = false;
  private _pageClosed = false;
  private _contextClosed = false;
  private _rebuild: Promise<TPage> | null = null;

  /** `createSession` 创建会话时调用。 */
  constructor(init: BrowserSessionInit<TPage, TContext, TOpts>) {
    this._opts = init.opts;
    this._host = init.host;
    this._getSessionEndedError = init.getSessionEndedError;
    this._page = init.page;
    this._context = init.context;
    this.watchPage(init.page);
    this.watchContext(init.context);
  }

  /** 当前 Page。可能已关闭；操作用 `ensurePage()` 的返回值。 */
  get page(): TPage {
    return this._page;
  }

  /**
   * 返回可用的 Page，并写回 `page`。
   * Page 还在则直接返回；只是 Page 关了则在原 Context 里新开。
   * Context 或 Browser 没了则按 `createSession` 的选项重建。名额不变。
   * 已 `close()` 时抛错。
   */
  async ensurePage(): Promise<TPage> {
    if (this._ended) throw this._getSessionEndedError();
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
  protected context(): TContext {
    return this._context;
  }

  /** 标记结束，避免关闭过程中 `ensurePage` 再重建。包内用 `session['end']()` 调用。 */
  protected end(): void {
    this._ended = true;
  }

  private watchPage(page: TPage): void {
    this._page = page;
    this._pageClosed = page.isClosed();
    page.once('close', () => {
      if (this._page !== page) return;
      this._pageClosed = true;
    });
  }

  private watchContext(context: TContext): void {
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

  private async rebuild(): Promise<TPage> {
    if (this._ended) throw this._getSessionEndedError();

    const browserDown = !this._host.isBrowserConnected();
    if (this._contextClosed || browserDown) {
      if (!this._contextClosed) await this._host.closeContextQuietly(this._context);
      if (this._ended) throw this._getSessionEndedError();
      const context = await this._host.openContext(this._opts);
      if (this._ended) {
        await this._host.closeContextQuietly(context);
        throw this._getSessionEndedError();
      }
      this.watchContext(context);
      this._pageClosed = true;
    }

    if (this._pageClosed || this._page.isClosed()) {
      const page = await this._context.newPage();
      if (this._ended) {
        await page.close().catch(() => undefined);
        throw this._getSessionEndedError();
      }
      this.watchPage(page);
    }

    return this._page;
  }
}
