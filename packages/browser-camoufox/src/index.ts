export { createCamoufoxService } from './camoufox.service';
export type { CamoufoxService, CamoufoxServiceCtor } from './camoufox.service';
export { BrowserSession } from './session';
export { toCamoufoxProxy, resolveCamoufoxHeadless } from './utils';
export type {
  BrowserProxy,
  BypassAntiDebugFeatures,
  WithPageOptions,
  CreateCamoufoxServiceOptions,
  CamoufoxPage,
  CamoufoxServiceStats,
} from './types';
export {
  buildBypassAntiDebugScript,
  resolveBypassAntiDebug,
  toPlaywrightProxy,
} from '@aomex-contrib/browser-common';

export { i18n } from './i18n';
