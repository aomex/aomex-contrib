import {
  BrowserSession as CommonBrowserSession,
  type BrowserSessionInit,
} from '@aomex-contrib/browser-common';
import type { BrowserContext } from 'playwright-core';
import { i18n } from './i18n';
import type { CamoufoxPage, WithPageOptions } from './types';

type Init = Omit<
  BrowserSessionInit<CamoufoxPage, BrowserContext, WithPageOptions>,
  'getSessionEndedError'
>;

/** `createSession` 返回的会话。对外是 `page`、`ensurePage()` 和 `close()`。 */
export class BrowserSession extends CommonBrowserSession<
  CamoufoxPage,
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
