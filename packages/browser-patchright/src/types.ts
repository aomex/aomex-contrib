import type { DurationInput } from '@aomex/common';
import type { Logger } from '@aomex/logger';
import type { BrowserContextOptions, Cookie, LaunchOptions, Page } from 'patchright';

/** `withPage` 回调中的 Page */
export type PatchrightPage = Page;

/** `getStats()` 返回值 */
export type PatchrightServiceStats = {
  /** 进行中的会话数（`withPage` / 未关闭的 `createSession`） */
  active: number;
  /** 因 `maxConcurrent` 排队中的数量 */
  waiting: number;
  /** Browser 是否仍连接 */
  connected: boolean;
};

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

/**
 * `withPage` / `createSession` 的 Context 选项。
 * 除 `proxy` / `cookies` 外，其余字段与 Patchright `BrowserContextOptions` 对齐，会覆盖 Service 级默认。
 */
export type WithPageOptions = {
  /**
   * 挂在 BrowserContext 上的代理（换代理不必重开 Browser）。
   * 账密直接写在 `proxy.username` / `proxy.password`。
   */
  proxy?: BrowserProxy;
  /**
   * Context 创建后调用 `addCookies`。
   * 若同时传 `storageState`，两者都会生效（先还原 storageState，再追加 cookies）。
   */
  cookies?: Cookie[];
} & Omit<BrowserContextOptions, 'proxy'>;

export type PatchrightViewport = {
  width: number;
  height: number;
};

export type CreatePatchrightServiceOptions = {
  /**
   * 是否无头。
   * 默认无头，方便 Docker / CI。`false` 且 Linux 无 `DISPLAY` 时，为本进程独占拉起 Xvfb（需已装 `xvfb`），并在 `onDestroy` 最后关掉。屏幕用 `viewport`，否则 `1920×1080`。
   * 默认值：`true`
   */
  headless?: boolean;
  /**
   * Context 视口。`null` 表示跟随真实窗口，避免固定分辨率指纹。
   * 默认值：`null`
   */
  viewport?: PatchrightViewport | null;
  /**
   * Context 时区。不传则沿用浏览器/系统默认（更利于反检测；有代理时建议与出口地区一致）。
   */
  timezoneId?: string;
  /**
   * Context 语言。不传则沿用浏览器/系统默认。
   */
  locale?: string;
  /** Context 默认超时（含导航）。默认值：`2 minutes` */
  defaultTimeout?: DurationInput;
  /** 关闭 Browser / Context 的等待上限。默认值：`10 seconds` */
  closeTimeout?: DurationInput;
  /**
   * 空闲回收：无进行中的会话（`withPage` / 未关闭的 `createSession`）达到该时长后关闭 Browser，降低常驻内存/句柄占用。
   * 关闭不等于停用——之后再有会话会自动重新 launch，无需手动启动。
   * 关与开互斥；有会话时不会关。不传则常驻到 `onDestroy`。
   * 例：`'5 minutes'` / `300_000`
   */
  idleTimeout?: DurationInput;
  /**
   * 同时进行的会话上限（`withPage` 与未关闭的 `createSession`）；超出则排队等待。
   * 不传则不限制。
   */
  maxConcurrent?: number;
  /**
   * 追加传给 `chromium.launch` 的选项。`args` 会追加在内置默认 args 之后。
   * `channel` 固定为 `'chrome'`（需镜像已 `patchright install chrome`）。
   * `headless` 用顶层字段；`proxy` 走 `withPage` / `createSession`。
   * `handleSIGINT` / `handleSIGTERM` / `handleSIGHUP` 固定为 `false`，进程信号交给 aomex 关停，
   * 避免 Patchright 抢先关掉浏览器。
   */
  launch?: Pick<
    LaunchOptions,
    | 'args'
    | 'artifactsDir'
    | 'chromiumSandbox'
    | 'downloadsPath'
    | 'env'
    | 'executablePath'
    | 'ignoreDefaultArgs'
    | 'slowMo'
    | 'timeout'
    | 'tracesDir'
  >;
  /**
   * 日志出口（如项目里的 `Logger` 实例 / `services.logger`）。
   */
  logger: Logger;
  /**
   * 自定义 User-Agent。默认不设置，沿用浏览器自带 UA（反检测推荐）。
   */
  userAgent?: string;
};
