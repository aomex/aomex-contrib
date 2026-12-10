import type { DurationInput } from '@aomex/common';
import type { Logger } from '@aomex/logger';
import type { Cookie, Page } from 'playwright-core';

/** `withPage` 回调中的 Page */
export type CamoufoxPage = Page;

/** `getStats()` 返回值 */
export type CamoufoxServiceStats = {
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
 * 单次 / 会话选项。只暴露常用字段；指纹、时区、语言等由 Camoufox + geoip 处理。
 */
export type WithPageOptions = {
  /**
   * 挂在 Context 上的代理（`NewContext`）；有代理时由 Camoufox 按出口 IP 对齐地域指纹。
   * 账密直接写在 `proxy.username` / `proxy.password`。
   */
  proxy?: BrowserProxy;
  /** Context 创建后 `addCookies` */
  cookies?: Cookie[];
};

export type CreateCamoufoxServiceOptions = {
  /**
   * 是否无头。
   * `false` 且 Linux 无 `DISPLAY` 时，本包独占拉起 1×1 的 Xvfb（需已装 `xvfb`），把显示号交给 Camoufox，并在 `onDestroy` 最后关掉。
   * 页面分辨率仍由 Camoufox 按身份生成。Debian / Ubuntu：`apt-get install xvfb`。
   * 默认值：`true`
   */
  headless?: boolean;
  /**
   * 人类化光标。`true` 或数字（单次移动秒数上限）。
   * 默认值：不启用
   */
  humanize?: boolean | number;
  /** Context 默认超时（含导航）。默认值：`2 minutes` */
  defaultTimeout?: DurationInput;
  /** 关闭 Browser / Context 的等待上限。默认值：`10 seconds` */
  closeTimeout?: DurationInput;
  /**
   * 空闲回收：无进行中会话达到该时长后关闭 Browser。
   * 之后再有 `withPage` / `createSession` 会自动重新 launch。
   */
  idleTimeout?: DurationInput;
  /**
   * 同时进行的会话上限；超出则排队。
   * 不传则不限制。
   */
  maxConcurrent?: number;
  /** 日志出口（如项目里的 `Logger` 实例 / `services.logger`）。 */
  logger: Logger;
};
