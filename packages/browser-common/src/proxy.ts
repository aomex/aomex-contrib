type BrowserProxyAuth = {
  username?: string;
  password?: string;
};

/** 代理：`server` 与 `host`+`port` 二选一 */
export type BrowserProxy =
  | (BrowserProxyAuth & {
      /** 完整代理地址，如 `http://1.2.3.4:8080` / `socks5://...` */
      server: string;
      host?: never;
      port?: never;
      protocol?: never;
    })
  | (BrowserProxyAuth & {
      /** 主机名或 IP；与 `port` 一起使用 */
      host: string;
      port: number;
      /**
       * 代理协议。也可写成 `socks5://`；最终会规范成 `scheme://`。
       * 默认值：`http`
       */
      protocol?: 'http' | 'https' | 'socks4' | 'socks5' | (string & {});
      server?: never;
    });

/** Playwright / Camoufox / Patchright 通用的 proxy 对象 */
export type PlaywrightProxy = {
  server: string;
  username?: string;
  password?: string;
};

/** 规范化协议名，如 `socks5` / `socks5://` → `socks5` */
function normalizeProxyProtocol(protocol: string | undefined): string {
  const raw = (protocol ?? 'http').trim().toLowerCase();
  return raw.replace(/:\/\/*$/, '') || 'http';
}

/** 将 `BrowserProxy` 转为 Playwright 系 `proxy`；`server` 空白则返回 `undefined` */
export function toPlaywrightProxy(
  proxy: BrowserProxy | undefined,
): PlaywrightProxy | undefined {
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
