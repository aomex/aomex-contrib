# @aomex-contrib/browser-patchright

基于 [Patchright](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright)（Playwright 驱动补丁版）的 aomex **Browser Service**：`onInit` 启动唯一浏览器进程，每次任务用独立 `BrowserContext` 注入代理。`channel` 固定为 Google Chrome（需镜像已装），并保留 `viewport: null`、不注入 UA 等反检测默认；默认有头（`headless: false`），Linux 无 `DISPLAY` 时会拉起 Xvfb。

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

`pnpm install` 会跑上面的 `postinstall` 装好 Chrome；镜像里再补系统依赖与 **Xvfb**（默认有头，无 `DISPLAY` 时会用到）：

```dockerfile
FROM node:26

WORKDIR /app

RUN pnpm install --frozen-lockfile

# 只装 Linux 系统库，不重复装 Chrome；再装 xvfb（默认有头需要）
RUN pnpm exec patchright install-deps chrome \
  && apt-get update \
  && apt-get install -y --no-install-recommends xvfb \
  && rm -rf /var/lib/apt/lists/*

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
- 默认 `headless: false`，无 `DISPLAY` 时需已装 `xvfb`；只要无头可显式 `headless: true` 并省略 xvfb
- `channel` 固定 `chrome`
- `/dev/shm` 建议 ≥ 1g，否则易崩

### 有头与 Xvfb

默认 `headless: false`。进程在 **Linux、没有 `DISPLAY`**（常见是 Docker / CI）时，本包为这个进程单独拉起一块 Xvfb，Chrome 仍按有头方式跑。显示号由 Xvfb 自己挑空闲的，多个进程各用各的。同一进程里的会话共用这一块。Service `onDestroy` 的最后一步关掉它，不监听进程退出。已经设了 `DISPLAY` 的环境直接用现成的屏。若只要无头、不装 Xvfb，显式传 `headless: true`。

屏幕用 `viewport`，没传则是 `1920×1080`。Chrome 会把这块真实分辨率报给页面。

本机 Debian / Ubuntu：`sudo apt-get install -y --no-install-recommends xvfb`。Arch：`sudo pacman -S xorg-server-xvfb`。

```ts
createPatchrightService({
  logger,
  // 默认有头；Linux 无 DISPLAY 时为本进程独占拉起 Xvfb
  // timezoneId / locale：与代理出口地区对齐
});
```

macOS、Windows，以及已经有 `DISPLAY` 的 Linux 桌面，直接用默认有头即可，不用装 Xvfb。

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

公开 API：`withPage`、`createSession`、`getStats`。会话用 `session.close()` 关掉。继承类**只放通用、可跨业务复用的方法**；具体站点点击流、账号流程仍放在各自业务 Service。

---

## 用法

### 单次任务：`withPage`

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

### 长期持有：`createSession`

跨多次业务调用复用同一会话时用。`createSession` 返回 `BrowserSession`，对外是 `page`、`ensurePage()` 和 `close()`。

用完由调用方自己 `session.close()`，业务 `onDestroy` 里直接写即可，不经过 `services` 代理。不调用就一直占着名额，`idleTimeout` 也不会开始算。Page 关掉不会代劳。进程退出时，浏览器 Service 会等 `session.close()` 和还在执行的 `withPage` 结束，再关 Browser，不会主动拆掉已经交出去的会话。

```ts
export default class AccountService extends Service {
  private session!: BrowserSession;

  protected override async onInit() {
    this.session = await services.browser.createSession({
      proxy: { host: '1.2.3.4', port: 8080 },
    });
  }

  async dig() {
    const page = await this.session.ensurePage();
    await page.goto('https://example.com');
  }

  protected override async onDestroy() {
    await this.session.close();
  }
}
```

每次操作用 `ensurePage()` 的返回值，不要沿用之前取出的 Page。Context 用 `page.context()`。

- Page 还在：直接返回
- 只是 Page 关了：在原 Context 里新开一页。代理和 Cookie 还在；新页是空白页，自己 `goto`
- Context 或 Browser 没了：按这次 `createSession` 的选项重建，并发名额不变。运行中后来写入的 Cookie 会丢掉，只重新套上当时传入的 `cookies`
- 已 `close()`：抛错

名额占到 `close()` 为止，不因为 Page 关掉而释放。

`WithPageOptions`：`proxy`（本包简化结构）、`cookies`（创建后再 `addCookies`）、`bypassAntiDebug`（绕过页面反调试，见下），以及 Patchright `BrowserContextOptions` 其余字段（会覆盖 Service 级默认）。

### 绕过反调试

遇到页面反调试（反复 `debugger`、`console.clear` 刷屏、`console.log` getter / `toString` 陷阱等）时，在 `withPage` / `createSession` 里打开 `bypassAntiDebug`：创建 Context 后 `addInitScript` 注入绕过脚本（实现见 `@aomex-contrib/browser-common`，改编自 [Anti-Anti-Debug](https://github.com/Andrews54757/Anti-Anti-Debug)）。

```ts
await services.browser.withPage({ bypassAntiDebug: true }, async (page) => {
  await page.goto('https://example.com');
});

// 或按项关闭：未写的项仍默认开，显式 false 关
await services.browser.withPage(
  { bypassAntiDebug: { consoleLog: false } },
  async (page) => {
    await page.goto('https://example.com');
  },
);
```

| 取值                              | 行为                                                       |
| --------------------------------- | ---------------------------------------------------------- |
| 不传 / `false`                    | 不注入（**默认**）                                         |
| `true` / `{}`                     | 下列细项全开                                               |
| `{ consoleClear?: boolean, ... }` | 未写的项默认开，显式 `false` 关；若全部为 `false` 则不注入 |

| 细项            | 作用                                                            | 默认   |
| --------------- | --------------------------------------------------------------- | ------ |
| `consoleClear`  | 屏蔽 `console.clear`                                            | `true` |
| `consoleTable`  | 屏蔽 `console.table`                                            | `true` |
| `consoleLog`    | 过滤 log 参数中的 function / getter / `toString` / 性能探测数组 | `true` |
| `debugger`      | 剥离 `Function` 构造源码里的 `debugger`，并打断死循环式注入     | `true` |
| `iframeConsole` | iframe load 后把已改写的 `console` 同步进子 frame               | `true` |

可能影响依赖正常 `console` 的站点，**默认不启用，按需打开**。

### 人类化光标

每个 Page 都带 `page.human`，第一次访问时才创建。[myuri](https://github.com/JWriter20/Myuri) 负责移动、点击、输入和滚动。`page.mouse` 和 `locator.click` 保持原样。页面关闭时释放光标。`humanize` 用来传光标配置，例如固定 `seed`。不传则只按本机系统选 `os`。单次 `withPage` / `createSession` 再传 `humanize` 时，相同字段盖过 Service 上的配置，`ensurePage` 重建时沿用这一次的配置。

```ts
await services.browser.withPage({}, async (page) => {
  await page.human.hover('#username');
  await page.human.click('#username', { delay: 10 });
  await page.human.type('#username', 'hello@example.com');
  await page.human.scroll('#footer');
});
```

参数位置和 `page.click`、`page.type`、`page.mouse.move`、`page.keyboard.type` 一致。`delay` 是按下到松开的毫秒数，不传则按人的按住时长取样，`0` 表示立刻松开。`timeout` 不传时跟 `defaultTimeout`（默认 2 分钟），`0` 表示不限制。`type` 不接受按键间隔，节奏由光标决定。`os` 跟随本机系统。

不是这个 Service 创建的 Page，用 `createHumanCursor(page)` 自己拿光标，可以传 `{ seed }` 复现同一套节奏。

### 行为说明

| API             | 作用                                             |
| --------------- | ------------------------------------------------ |
| `onInit`        | 首次用到 Service 时 `chromium.launch`            |
| `withPage`      | 单次：`createSession` → 回调 → `session.close()` |
| `createSession` | 返回 `BrowserSession`；占并发名额直到 `close()`  |
| `ensurePage`    | 同一会话内重建已关闭的 Page；名额不变            |
| `session.close` | 调用方主动关闭并释放名额；可写在业务 `onDestroy` |
| `getStats`      | `{ active, waiting, connected }` 并发与连接状态  |
| `idleTimeout`   | 无进行中会话时回收 Browser；下次自动再启         |
| `maxConcurrent` | 同时会话上限；超出排队                           |
| `onDestroy`     | 等会话和 `withPage` 结束后再关 Browser；超时强杀 |

代理：`proxy.server`，或 `proxy.host` + `proxy.port`（可用 `protocol`，默认 `http`；SOCKS 写 `socks5`）；账密写在 `proxy.username` / `proxy.password`。

人机验证（reCAPTCHA / hCaptcha）请在业务 Service 里直接调打码平台 API。

---

## 配置项

`createPatchrightService({ ... })`：

| 字段             | 说明                                                                                                                                            | 默认           |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `headless`       | 无头。`false` 且 Linux 无 DISPLAY 时为本进程独占起 Xvfb（需 xvfb），在 onDestroy 最后关闭；屏幕为 viewport，否则 1920×1080                      | `false`        |
| `humanize`       | `page.human` 的光标配置（如 `seed`、`os`）。单次 `withPage` / `createSession` 可再传，相同字段盖过这里。`page.mouse` / `locator.click` 仍是原样 | —              |
| `viewport`       | 视口；`null` 跟随窗口/显示，避免固定分辨率指纹                                                                                                  | `null`         |
| `timezoneId`     | Context 时区；不传则用系统默认                                                                                                                  | —              |
| `locale`         | Context 语言；不传则用系统默认                                                                                                                  | —              |
| `defaultTimeout` | Context 默认超时，也是 `page.human` 不传 `timeout` 时的等待（`DurationInput`）                                                                  | `'2 minutes'`  |
| `closeTimeout`   | 关闭 Browser/Context 等待上限                                                                                                                   | `'10 seconds'` |
| `idleTimeout`    | 空闲回收 Browser；再有任务会自动 launch                                                                                                         | —              |
| `maxConcurrent`  | 同时会话上限（含 `createSession`）；超出排队；不传则不限制                                                                                      | —              |
| `launch`         | 追加给 `chromium.launch` 的部分字段（`channel`、`headless`、信号、`proxy` 不在其中）；`args` 追加其后                                           | —              |
| `logger`         | **必填**，`Logger` 实例                                                                                                                         | —              |
| `userAgent`      | 自定义 UA；默认不设置（推荐）                                                                                                                   | —              |

`withPage` / `createSession` 选项除 `proxy` / `cookies` 外，还可传 `humanize` 盖过 Service 的光标配置，或按需开启 `bypassAntiDebug`（见上文「绕过反调试」）。

站点专用点击流放在**业务 Service**。

---

通用能力见：https://aomex.js.org
