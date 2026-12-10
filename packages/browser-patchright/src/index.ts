export { createPatchrightService } from './patchright.service';
export type { PatchrightService, PatchrightServiceCtor } from './patchright.service';
export { BrowserSession } from './session';
export {
  sanitizeUserDataDirName,
  mergeProxy,
  toPatchrightProxy,
  chromeUserAgentFromVersion,
} from './utils';
export type {
  BrowserProxy,
  BypassAntiDebugFeatures,
  WithPageOptions,
  PatchrightViewport,
  CreatePatchrightServiceOptions,
  PatchrightPage,
  PatchrightServiceStats,
} from './types';
export {
  buildBypassAntiDebugScript,
  resolveBypassAntiDebug,
  toPlaywrightProxy,
} from '@aomex-contrib/browser-common';

export { i18n } from './i18n';
