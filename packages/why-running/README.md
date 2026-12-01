# @aomex-contrib/why-running

SIGINT / SIGTERM 后若进程未退出，打印仍保持运行的 async handle（类型、asyncId、资源摘要）与调用栈。

## 安装

```bash
pnpm add @aomex-contrib/why-running
```

## 用法

### 代码里注册

在进程入口尽早调用一次。`delay` 为收到 SIGINT / SIGTERM 后等待多少毫秒再 dump；应小于父进程强杀超时，避免输出被截断。`nodeModules` 为是否打印 `node_modules` 中的栈帧。

```ts
import { registerWhyRunning } from '@aomex-contrib/why-running';

registerWhyRunning({
  // 默认值：`3000`
  delay: 3000,
  // 默认值：`false`
  nodeModules: false,
});
```

省略参数则使用默认值：

```ts
registerWhyRunning();
```

重复调用无效。

### 经 `--import` 注入（默认参数）

适合本地 `start.mjs` 用 `NODE_OPTIONS` 注入子进程，无需改业务入口：

```bash
node --import @aomex-contrib/why-running/register src/web.ts
```

```js
const childEnv = {
  ...process.env,
  NODE_OPTIONS: [process.env.NODE_OPTIONS, '--import @aomex-contrib/why-running/register']
    .filter(Boolean)
    .join(' '),
};
```

该入口等价于 `registerWhyRunning()`（`delay: 3000`）。需要自定义延迟时，请改用代码注册，不要叠用两种方式。
