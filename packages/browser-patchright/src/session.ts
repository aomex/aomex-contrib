import {
  BrowserSession as CommonBrowserSession,
  type BrowserSessionInit,
} from '@aomex-contrib/browser-common';
import type { BrowserContext } from 'patchright';
import { i18n } from './i18n';
import type { PatchrightPage, WithPageOptions } from './types';

type Init = Omit<
  BrowserSessionInit<PatchrightPage, BrowserContext, WithPageOptions>,
  'getSessionEndedError'
>;

/** `createSession` 返回的会话。对外是 `page`、`ensurePage()` 和 `close()`。 */
export class BrowserSession extends CommonBrowserSession<
  PatchrightPage,
  BrowserContext,
  WithPageOptions
> {
  /** `createSession` 创建会话时调用。 */
  constructor(init: Init) {
    super({
      ...init,
      getSessionEndedError: () => new Error(i18n.t('session_ended')),
    });
  }
}
