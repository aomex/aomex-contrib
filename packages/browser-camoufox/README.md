# @aomex-contrib/browser-camoufox

基于 [Camoufox](https://camoufox.com/)（反检测 Firefox）的 aomex **Browser Service**：`onInit` 启动唯一浏览器进程，每次任务用 `NewContext` 换独立身份；有代理时由 Camoufox 按出口 IP 对齐时区 / 语言 / WebRTC 等（无需也不应再手填 UA / 指纹）。默认有头（`headless: false`），Linux 无 `DISPLAY` 时会拉起 Xvfb。

适合：要 Firefox 级反检测、按任务换代理与身份；与 `@aomex-contrib/browser-patchright`（Chrome / Patchright）互补。

---

## 安装

```bash
pnpm add @aomex-contrib/browser-camoufox camoufox playwright-core
```

`playwright-core` 需满足 Camoufox peer（当前 `< 1.63`）。

`pnpm add camoufox` 只装 Node 启动器，不含浏览器。`camoufox fetch` 用一次 GitHub API，取**当前这份** `camoufox` **配对并测试过的** Camoufox（改过的 Firefox）构建，下载后装进用户缓存。Linux 上是 `~/.cache/camoufox`，其它系统用 `camoufox path` 看实际目录。什么都没装上时，这条命令以非 0 退出。

放进 `postinstall`，是让 `pnpm install`（含镜像构建）就把浏览器放好。漏掉的话，第一次启动浏览器时才会下载。共享 CI 上 GitHub API 容易被限流，设置 `GITHUB_TOKEN` 提高额度。GeoIP 库不在这次下载里，第一次按代理对齐地域时再取。

```json
{
  "scripts": {
    "postinstall": "camoufox fetch"
  }
}
```

Docker 里把共享内存加大，否则 Firefox 容易崩；默认有头，无 `DISPLAY` 时还需装 **Xvfb**：

```dockerfile
FROM node:26

RUN apt-get update \
  && apt-get install -y --no-install-recommends xvfb \
  && rm -rf /var/lib/apt/lists/*
```

```bash
docker run --shm-size=1g your-image
```

```yaml
services:
  app:
    shm_size: 1g
```

### 有头与 Xvfb

默认 `headless: false`。进程在 **Linux、没有** `DISPLAY`（常见是 Docker / CI）时，本包为这个进程单独拉起一块 1×1 的 Xvfb，把显示号交给 Camoufox，浏览器仍按有头方式跑。页面上的分辨率由 Camoufox 按身份生成，不读这块屏的尺寸。显示号由 Xvfb 自己挑空闲的，多个进程各用各的。同一进程里的会话共用这一份。Service `onDestroy` 的最后一步关掉它，不监听进程退出。已经设了 `DISPLAY` 的环境直接用现成的屏。若只要无头、不装 Xvfb，显式传 `headless: true`。

本机 Debian / Ubuntu：

```bash
sudo apt-get update
sudo apt-get install -y --no-install-recommends xvfb
```

Arch：`sudo pacman -S xorg-server-xvfb`。

```ts
createCamoufoxService({
  logger,
  // 默认有头；Linux 无 DISPLAY 时为本进程独占拉起 Xvfb
});
```

macOS、Windows，以及已经有 `DISPLAY` 的 Linux 桌面，直接用默认有头即可，不用装 Xvfb。

---

## 注册

```ts
// src/services/browser.service.ts
import { createCamoufoxService } from '@aomex-contrib/browser-camoufox';
import { Logger } from '@aomex/logger';

export default createCamoufoxService({
  logger: new Logger(),
  // idleTimeout: '5 minutes',
  // maxConcurrent: 3,
});

// src/services/index.ts
export const services = await combineServices({
  browser: () => import('./browser.service.js'),
});
```

请用 `() => import(...)` 懒加载，避免进程一启动就拉起 Camoufox。

---

## 用法

### 单次任务：`withPage`

```ts
const html = await services.browser.withPage(
  {
    proxy: { host: '1.2.3.4', port: 8080, username: 'u', password: 'p' },
    cookies: savedCookies,
    // 站点用 debugger / console 反调试时再开：
    // bypassAntiDebug: true,
    // bypassAntiDebug: { consoleLog: false },
  },
  async (page, context) => {
    await page.goto('https://example.com');
    return page.content();
  },
);
```

### 长期持有：`createSession`

跨多次调用复用同一会话时用。`createSession` 返回 `BrowserSession`，对外是 `page`、`ensurePage()` 和 `close()`。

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

### 行为说明

| API             | 作用                                                    |
| --------------- | ------------------------------------------------------- |
| `onInit`        | `Camoufox()` 启动唯一 Browser                           |
| `withPage`      | `createSession` → 回调 → `session.close()`              |
| `createSession` | 返回 `BrowserSession`；占名额直到 `close()`             |
| `ensurePage`    | 同一会话内重建已关闭的 Page；名额不变                   |
| `session.close` | 调用方主动关闭并释放名额；可写在业务 `onDestroy`        |
| `getStats`      | `{ active, waiting, connected }`                        |
| `idleTimeout`   | 无进行中会话时回收 Browser                              |
| `maxConcurrent` | 同时会话上限；超出排队                                  |
| `onDestroy`     | 等会话结束后关 Browser（超时强杀），最后关掉本包的 Xvfb |

代理：`proxy.server`，或 `proxy.host` + `proxy.port`（`protocol` 默认 `http`）。

指纹 / 时区 / 语言 / UA **不要**在业务里乱设；有代理时交给 Camoufox。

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

---

## 配置项

`createCamoufoxService({ ... })`：

| 字段             | 说明                                                                                      | 默认           |
| ---------------- | ----------------------------------------------------------------------------------------- | -------------- |
| `headless`       | 无头。`false` 且 Linux 无 DISPLAY 时本包独占起 1×1 Xvfb（需 xvfb），在 onDestroy 最后关闭 | `false`        |
| `humanize`       | 人类化光标；`true` 或数字（秒）；`false` 关闭                                             | `true`         |
| `defaultTimeout` | Context 默认超时                                                                          | `'2 minutes'`  |
| `closeTimeout`   | 关闭 Browser / Context 等待上限                                                           | `'10 seconds'` |
| `idleTimeout`    | 空闲回收 Browser                                                                          | —              |
| `maxConcurrent`  | 同时会话上限                                                                              | —              |
| `logger`         | **必填**                                                                                  | —              |

`withPage` / `createSession` 选项：

| 字段              | 说明                                               | 默认 |
| ----------------- | -------------------------------------------------- | ---- |
| `proxy`           | Context 代理；有代理时 Camoufox 按出口对齐地域指纹 | —    |
| `cookies`         | Context 创建后 `addCookies`                        | —    |
| `bypassAntiDebug` | 遇反调试时再开；取值与细项见上文「绕过反调试」     | —    |

---

通用能力见：https://aomex.js.org
