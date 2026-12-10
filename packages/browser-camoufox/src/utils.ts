import type { BrowserProxy } from './types';

/** 规范化协议名，如 `socks5` / `socks5://` → `socks5` */
function normalizeProxyProtocol(protocol: string | undefined): string {
  const raw = (protocol ?? 'http').trim().toLowerCase();
  return raw.replace(/:\/\/*$/, '') || 'http';
}

/** 将 `BrowserProxy` 转为 Camoufox / Playwright `proxy`；`server` 空白则返回 `undefined` */
export function toCamoufoxProxy(
  proxy: BrowserProxy | undefined,
): { server: string; username?: string; password?: string } | undefined {
  if (!proxy) return undefined;
  const server =
    'host' in proxy
      ? `${normalizeProxyProtocol(proxy.protocol)}://${proxy.host}:${proxy.port}`
      : proxy.server.trim();
  if (!server) return undefined;
  return {
    server,
    ...(proxy.username
      ? { username: proxy.username, password: proxy.password ?? '' }
      : null),
  };
}

/**
 * 传给 Camoufox 的 headless。始终是布尔值。
 * Linux 无 `DISPLAY` 的有头模式由本包自己起 Xvfb，不再使用 Camoufox 的 `'virtual'`。
 */
export function resolveCamoufoxHeadless(headless: boolean): boolean {
  return headless;
}
