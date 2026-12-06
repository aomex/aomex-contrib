# @aomex-contrib/why-running

排查「关停后进程却不退出」时用：在 SIGINT / SIGTERM，或进程事件 `aomex:exit` 之后，延迟再把仍挂着的 async handle（类型、asyncId、资源摘要）和创建时的调用栈打到 stderr。

---

## 1. 安装

```bash
pnpm add @aomex-contrib/why-running
```

---

## 2. 选一种接入方式

二选一，**不要叠用**（重复调用无效，第二种不会再生效）。

| 方式                          | 何时用                                 | 能否改 `delay` / `nodeModules`           |
| ----------------------------- | -------------------------------------- | ---------------------------------------- |
| 代码里 `registerWhyRunning()` | 能改业务入口，或要自定义参数           | 能                                       |
| `--import …/register`         | 不想改业务代码；CLI 或父进程注入子进程 | `delay` 可用环境变量；`nodeModules` 不能 |

默认：`delay: 5000`（收到信号后再等 5 秒才 dump）、`nodeModules: false`（栈里不打印 `node_modules`）。

环境变量 `WHY_RUNNING_DELAY`（毫秒）可覆盖默认 `delay`；代码里显式传入 `delay` 时优先于环境变量。

`delay` 应小于父进程 / 编排系统的强杀超时，否则 dump 还没打完进程就被杀掉。

---

## 3. 方式 A：代码里注册

在**进程入口尽早**调用一次（在起服务器、开定时器之前）：

```ts
import { registerWhyRunning } from '@aomex-contrib/why-running';

registerWhyRunning({
  // 默认值：`5000`
  delay: 5000,
  // 默认值：`false`
  nodeModules: false,
});
```

省略参数则用默认值：

```ts
registerWhyRunning();
```

除信号外，也会在进程事件 `aomex:exit` 上开始计时（`ConsoleApp.exit()` 收尾后发出）。`--import` 注入同样生效，不必把 App 传进来。

---

## 4. 方式 B：`--import` 注入

等价于入口里写了 `registerWhyRunning()`。业务文件不用改；需要改 `delay` 时设环境变量即可。

### 4.1 命令行直接跑

```bash
node --import @aomex-contrib/why-running/register src/web.ts

# 自定义 delay（毫秒）
WHY_RUNNING_DELAY=1000 node --import @aomex-contrib/why-running/register src/web.ts
```

### 4.2 父进程 `spawn` / `fork` 子进程

本地常用 `start.mjs` 起子进程时：把 `--import` **追加**进子进程的 `NODE_OPTIONS`（保留原有值），再交给 `spawn` 的 `env`：

```js
import { spawn } from 'node:child_process';

const child = spawn(process.execPath, ['src/web.ts'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    WHY_RUNNING_DELAY: '1000',
    NODE_OPTIONS: [
      process.env.NODE_OPTIONS,
      '--import @aomex-contrib/why-running/register',
    ]
      .filter(Boolean)
      .join(' '),
  },
});
```

要点：

1. 改的是**子进程**的环境，不是当前 `start.mjs` 自己
2. `.filter(Boolean).join(' ')`：原先没有 `NODE_OPTIONS` 时不会多出一个空段
3. 需要改 `nodeModules` 时改用方式 A，不要再叠 `--import`

---

## 5. 怎么验证生效

1. 按上面任一方式启动进程
2. 故意留一个未 `clear` 的 `setInterval`，或未 `close` 的 server
3. 终端按 `Ctrl+C`（SIGINT）、发 SIGTERM，或让进程发出 `aomex:exit`（例如 `ConsoleApp.exit()` 收尾后）
4. 等待约 `delay` 毫秒后，stderr 应出现类似：

```text
There are N handle(s) keeping the process running.

# Timeout (asyncId=…)
  timeout 1000ms
  at …
```

没有输出、进程却立刻退出：说明已经没有 keep-alive 的 handle，本包无事可报。  
有 handle 但没有任何 dump：多半是 `delay` 大于强杀超时，或接入方式没挂到真正跑业务的那个进程上。
