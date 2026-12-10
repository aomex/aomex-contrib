# @aomex-contrib/browser-common

浏览器服务**公共能力**：供 `@aomex-contrib/browser-camoufox`、`@aomex-contrib/browser-patchright` 内部复用。

业务应用一般直接依赖具体浏览器包即可，不必单独安装本包。

---

## 当前能力

### 代理：`BrowserProxy` / `toPlaywrightProxy`

统一 `server` 与 `host`+`port` 二选一的代理类型，并转成 Playwright 系 `{ server, username?, password? }`。各浏览器包仍导出别名 `toCamoufoxProxy` / `toPatchrightProxy`。

### Xvfb：`startVirtualDisplay` / `stopVirtualDisplay`

公共启动 / 停止核。各包自行拼 `args`（与可选 `env`）并注入 i18n 文案后调用。

### 会话：`BrowserSession`

泛型会话（`ensurePage` / `close`）。各包薄封装以注入 `session_ended` 文案，并固定 Page / Context / 选项类型。

### 绕过反调试：`bypassAntiDebug`

`resolveBypassAntiDebug` + `buildBypassAntiDebugScript`：按开关拼接页面注入脚本（改编自 [Anti-Anti-Debug](https://github.com/Andrews54757/Anti-Anti-Debug)）。

```ts
import {
  resolveBypassAntiDebug,
  buildBypassAntiDebugScript,
} from '@aomex-contrib/browser-common';

const flags = resolveBypassAntiDebug(true);
// 或关掉个别项：resolveBypassAntiDebug({ consoleLog: false })
if (flags) {
  await context.addInitScript(buildBypassAntiDebugScript(flags));
}
```

| 细项            | 作用                                                            | 默认   |
| --------------- | --------------------------------------------------------------- | ------ |
| `consoleClear`  | 屏蔽 `console.clear`                                            | `true` |
| `consoleTable`  | 屏蔽 `console.table`                                            | `true` |
| `consoleLog`    | 过滤 log 参数中的 function / getter / `toString` / 性能探测数组 | `true` |
| `debugger`      | 剥离 `Function` 构造源码里的 `debugger`                         | `true` |
| `iframeConsole` | iframe load 后同步已改写的 `console`                            | `true` |

`true` / `{}` 全开；传对象时未写的项默认开，显式 `false` 关；不传或 `false` 则 `resolve` 返回 `null`，不要注入。`browser-camoufox` / `browser-patchright` 也是**默认不注入**，在 `withPage` / `createSession` 里显式传 `bypassAntiDebug` 再开。

---

通用能力见：https://aomex.js.org
