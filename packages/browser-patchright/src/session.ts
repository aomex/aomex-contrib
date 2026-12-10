import {
  BrowserSession as CommonBrowserSession,
  type BrowserSessionContext,
  type BrowserSessionInit,
} from '@aomex-contrib/browser-common';
import type { BrowserContext, Page } from 'patchright';
import { i18n } from './i18n';
import type { WithPageOptions } from './types';

/** `newPage` 的返回值跟会话页面走，其余仍是 Patchright 的 Context。 */
export type SessionContext<TPage extends Page> = Omit<BrowserContext, 'newPage'> &
  BrowserSessionContext<TPage>;

type Init<TPage extends Page> = Omit<
  BrowserSessionInit<TPage, SessionContext<TPage>, WithPageOptions>,
  'getSessionEndedError'
>;

/** `createSession` 返回的会话。对外是 `page`、`ensurePage()` 和 `close()`。 */
export class BrowserSession<TPage extends Page = Page> extends CommonBrowserSession<
  TPage,
  SessionContext<TPage>,
  WithPageOptions
> {
  /** `createSession` 创建会话时调用。 */
  constructor(init: Init<TPage>) {
    super({
      ...init,
      getSessionEndedError: () => new Error(i18n.t('session_ended')),
    });
  }
}
