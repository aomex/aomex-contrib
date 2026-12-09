# @aomex-contrib/browser-patchright

基于 [Patchright](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright)（Playwright 驱动补丁版）的 aomex **Browser Service**：`onInit` 启动唯一浏览器进程，每次任务用独立 `BrowserContext` 注入代理。`channel` 固定为 Google Chrome（需镜像已装），并保留 `viewport: null`、不注入 UA 等反检测默认；Docker 下默认仍无头。

适合：业务里多处要开浏览器、按账号/任务换代理、retry 时复用同一 Browser。

仅支持 **Google Chrome**（`channel` 焊死为 `chrome`）；Firefox / WebKit 不在 Patchright 补丁范围内。

---

## 安装浏览器

`pnpm add` 只装 npm 包，不会下载浏览器。本包 `channel` 固定为 **Google Chrome**。

本包运行时要求 **Node >= 26.13.0**。`patchright` 为 peer，需业务侧自行安装（不要再装 `playwright` 当驱动）。

推荐用法：业务项目用 `postinstall` 装 Chrome；Docker 再加一条系统依赖即可（不要每次 `--with-deps`）。加 `--no-shell`，避免顺带下载用不到的 `chromium-headless-shell`。

### 本地

```bash
pnpm add @aomex-contrib/browser-patchright patchright
```

```json
{
  "scripts": {
    "postinstall": "patchright install --no-shell chrome"
  }
}
```

### Docker

`pnpm install` 会跑上面的 `postinstall` 装好 Chrome；镜像里再补系统依赖：

```dockerfile
FROM node:26

WORKDIR /app

RUN pnpm install --frozen-lockfile

# 只装 Linux 系统库，不重复装 Chrome
RUN pnpm exec patchright install-deps chrome

...

CMD ["node", "dist/index.js"]
```

```bash
docker run --shm-size=1g your-image
```

```yaml
services:
  app:
    shm_size: 1g
```

要点：

- 用官方 `node:26`（Debian）；避开 Alpine / musl
- 默认 `headless: true`；`channel` 固定 `chrome`
- `/dev/shm` 建议 ≥ 1g，否则易崩

### Docker：有界面（可选，反检测更强）

```dockerfile
FROM node:26

RUN apt-get update \
  && apt-get install -y --no-install-recommends xvfb \
  && rm -rf /var/lib/apt/lists/*

...

CMD ["node", "dist/index.js"]
```

```ts
createPatchrightService({
  logger,
  headless: false, // Linux 无 DISPLAY 时自动起 Xvfb
  // timezoneId / locale：与代理出口地区对齐
});
```

---

## 注册

```ts
// src/services/browser.service.ts
import { createPatchrightService } from '@aomex-contrib/browser-patchright';
import { Logger } from '@aomex/logger';

export default createPatchrightService({
  logger: new Logger(),
  // idleTimeout: '5 minutes',
  // maxConcurrent: 3,
  // timezoneId / locale：有代理时建议与出口地区一致；不传则用系统默认
});

// src/services/index.ts
export const services = await combineServices({
  browser: () => import('./browser.service.js'),
  // ...
});
```

不要在 `services/index` 里直接 `import` 并内联 `createPatchrightService(...)`：

```ts
// ❌ 入口一加载就会拉起 Patchright，进程一开始就多占内存
import { createPatchrightService } from '@aomex-contrib/browser-patchright';
browser: async () => createPatchrightService({ logger }),
```

应像上文一样 `() => import('./browser.service.js')`，等第一次用到 browser 再加载。

### 继承扩展方法

`createPatchrightService` 返回的是 class，可 `extends` 后加业务方法（内部继续调 `withPage`）：

```ts
// src/services/browser.service.ts
import {
  createPatchrightService,
  type WithPageOptions,
} from '@aomex-contrib/browser-patchright';
import { Logger } from '@aomex/logger';
import type { BrowserContext, Page } from 'patchright';

const PatchrightService = createPatchrightService({
  logger: new Logger(),
});

export default class BrowserService extends PatchrightService {
  /** 失败时截图后原样抛出；各业务 Service 复用，不要把站点流程写进来 */
  async withPageOrScreenshot<T>(
    opts: WithPageOptions,
    onHandle: (page: Page, context: BrowserContext) => Promise<T>,
  ): Promise<T> {
    return this.withPage(opts, async (page, context) => {
      try {
        return await onHandle(page, context);
      } catch (error) {
        await page.screenshot({ path: `failed-${Date.now()}.png`, fullPage: true });
        throw error;
      }
    });
  }

  /** 打开 URL 并返回页面 HTML */
  async getHtml(url: string, opts: WithPageOptions = {}) {
    return this.withPage(opts, async (page) => {
      await page.goto(url);
      return page.content();
    });
  }
}
```

公开 API：`withPage`、`getStats`。继承类**只放通用、可跨业务复用的方法**；具体站点点击流、账号流程仍放在各自业务 Service。

---

## 用法

```ts
const proxy = {
  host: '1.2.3.4',
  port: 8080,
  username: 'u',
  password: 'p',
};

const cookies = await services.browser.withPage(
  {
    proxy,
    cookies: savedCookies,
    // storageState / geolocation / permissions ...
    // 尽量不要乱加 extraHTTPHeaders / userAgent
  },
  async (page, context) => {
    await page.goto('https://example.com/login');
    return context.cookies();
  },
);
```

`WithPageOptions`：`proxy`（本包简化结构）、`cookies`（创建后再 `addCookies`），以及 Patchright `BrowserContextOptions` 其余字段（会覆盖 Service 级默认）。

### 行为说明

| API             | 作用                                                          |
| --------------- | ------------------------------------------------------------- |
| `onInit`        | 首次用到 Service 时 `chromium.launch`                         |
| `withPage`      | `newContext({ proxy })` → `newPage` → 回调 → **关闭 Context** |
| `getStats`      | `{ active, waiting, connected }` 并发与连接状态               |
| `idleTimeout`   | 空闲回收 Browser（省内存）；下次 `withPage` 自动再启          |
| `maxConcurrent` | 同时 `withPage` 上限；超出排队                                |
| `onDestroy`     | 关 Browser；超时强杀进程                                      |

代理：`proxy.server`，或 `proxy.host` + `proxy.port`（可用 `protocol`，默认 `http`；SOCKS 写 `socks5`）；账密写在 `proxy.username` / `proxy.password`。

人机验证（reCAPTCHA / hCaptcha）请在业务 Service 里直接调打码平台 API。

---

## 配置项

`createPatchrightService({ ... })`：

| 字段             | 说明                                                                                                  | 默认           |
| ---------------- | ----------------------------------------------------------------------------------------------------- | -------------- |
| `headless`       | 是否无头；`false` 时 Linux 无 DISPLAY 会自动起 Xvfb（需已安装）                                       | `true`         |
| `viewport`       | 视口；`null` 跟随窗口/显示，避免固定分辨率指纹                                                        | `null`         |
| `timezoneId`     | Context 时区；不传则用系统默认                                                                        | —              |
| `locale`         | Context 语言；不传则用系统默认                                                                        | —              |
| `defaultTimeout` | Context 默认超时（`DurationInput`）                                                                   | `'2 minutes'`  |
| `closeTimeout`   | 关闭 Browser/Context 等待上限                                                                         | `'10 seconds'` |
| `idleTimeout`    | 空闲回收 Browser；再有任务会自动 launch                                                               | —              |
| `maxConcurrent`  | 同时 `withPage` 上限；超出排队；不传则不限制                                                          | —              |
| `launch`         | 追加给 `chromium.launch` 的部分字段（`channel`、`headless`、信号、`proxy` 不在其中）；`args` 追加其后 | —              |
| `logger`         | **必填**，`Logger` 实例                                                                               | —              |
| `userAgent`      | 自定义 UA；默认不设置（推荐）                                                                         | —              |

站点专用点击流放在**业务 Service**。

---

通用能力见：https://aomex.js.org
