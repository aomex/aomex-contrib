export { toPlaywrightProxy as toCamoufoxProxy } from '@aomex-contrib/browser-common';

/**
 * 传给 Camoufox 的 headless。始终是布尔值。
 * Linux 无 `DISPLAY` 的有头模式由本包自己起 Xvfb，不再使用 Camoufox 的 `'virtual'`。
 */
export function resolveCamoufoxHeadless(headless: boolean): boolean {
  return headless;
}
