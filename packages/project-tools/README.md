# @aomex-contrib/project-tools

Aomex 项目的 Docker 构建、宿主机部署与本地 start 辅助。脚手架生成的项目默认依赖本包：镜像构建走 CLI，部署 / cron / 本地 start 脚本直接 `import`。

---

## 1. 安装

```bash
pnpm add @aomex-contrib/project-tools
```

`delete-files` 在生产安装之后执行，所以本包应放在生产 `dependencies`。

---

## 2. CLI：`project-tools`

```bash
# pnpm / yarn
pnpm project-tools esbuild-minify build tsconfig.json
pnpm project-tools fix-source-map build
pnpm project-tools delete-files
pnpm project-tools cron-stats cron
pnpm project-tools cron-stop cron

# npm
npm exec -- project-tools esbuild-minify build tsconfig.json
```

| 子命令           | 做什么                                                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------------------------- |
| `esbuild-minify` | 原地压缩 `<dir>/**/*.js`（不 bundle），写出 source map；`target` 读传入的 tsconfig，缺省 `esnext`          |
| `fix-source-map` | 把 `<dir>/**/*.js.map` 的 `sources` 收成文件名                                                             |
| `delete-files`   | 若判定为 pnpm 则删除 store；再去掉 `node_modules` 的 `@types`、source map 与 `.d.ts` / `.d.mts` / `.d.cts` |
| `cron-stats`     | 有 `<service>` 部署容器走 compose，否则走宿主机 `aomex cron:stats`                                         |
| `cron-stop`      | 有 `<service>` 部署容器走 compose，否则走宿主机 `aomex cron:stop`                                          |

包管理器判定顺序：`npm_config_user_agent` → `pnpm-lock.yaml` → `yarn.lock` → 否则按 npm。

拉起 aomex CLI 的顺序：项目 `scripts.aomex` → `@aomex/console/bin` → `node_modules/@aomex/console/bin.mjs`。

推荐的镜像构建顺序（与脚手架一致）：

```bash
npm install -g corepack
corepack enable
pnpm install --no-prod --frozen-lockfile --no-runtime
pnpm tsc
pnpm tsc-alias --resolve-full-paths
pnpm project-tools esbuild-minify build tsconfig.json
pnpm project-tools fix-source-map build
rm -rf src
mv build/src .
pnpm install --prod --no-runtime
pnpm project-tools delete-files
```

`install --prod` 必须在 `delete-files` **之前**。反过来会把 store 装回来，刚删掉的 map / `.d.ts` 也会回来。

---

## 3. 部署脚本：`import` Docker 封装

```js
import {
  runDocker,
  resolveDockerComposeFiles,
  stopCronWithProgress,
  requireRunningCronComposeFiles,
} from '@aomex-contrib/project-tools';

runDocker(['build', '--tag', 'app:production', '--file', 'Dockerfile.production', '.']);

// 无 running 服务时 stop 退出 0、stats 退出 1；compose 按 docker-compose-*.yml 查找，服务名由调用方传入
const composeFiles = requireRunningCronComposeFiles('cron', 0);
for (const composeFile of composeFiles) {
  const stopCode = await stopCronWithProgress(composeFile, 'pnpm', 'cron');
  if (stopCode !== 0) process.exit(stopCode);
}
```

`runDocker` 会探测能否直连 `docker`，不行再试 `sudo -n docker` / `sudo docker`。

| 导出                                                     | 说明                                                                                                                                            |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `runDocker(args, opts?)`                                 | 跑 docker / docker compose；`opts.exitOnError` 默认值：`true`                                                                                   |
| `stopCronWithProgress(composeFile, aomexExec, service)`  | `restart=no` → 容器内执行 aomex `cron:stop` → `compose stop` → 写回 `unless-stopped`；`aomexExec` 为兼容保留；返回退出码，不自行 `process.exit` |
| `resolveDockerComposeFiles(serviceName?)`                | 在当前目录 `docker-compose-*.yml` 里找正在跑的项目；传入 `serviceName` 时只看该服务；按容器 id 去重。空列表不退出                               |
| `requireRunningCronComposeFiles(service, emptyExitCode)` | 同上，没有命中则打印并按 `emptyExitCode` 退出                                                                                                   |
| `runCronStats(service)`                                  | 有部署容器走 compose，否则走宿主机 `aomex cron:stats`；返回退出码                                                                               |
| `runCronStop(service)`                                   | 有部署容器走 compose，否则走宿主机 `aomex cron:stop`；返回退出码                                                                                |

---

## 4. 本地 start：`import` 本地封装

```js
import {
  downCompose,
  startLocalCli,
  startLocalWeb,
  upCompose,
  waitChildrenOrKill,
} from '@aomex-contrib/project-tools';

upCompose('docker-compose.yml');
const gracefulShutdownMs = 10_000;
const api = startLocalWeb('src/web.ts', { gracefulShutdownMs });
const cron = startLocalCli('cron:start', { gracefulShutdownMs });
```

| 导出                                                | 说明                                                                                         |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `upCompose(composeFile)`                            | `compose --file <file> up --wait`，再检查 `ps` 是否含 `unhealthy`                            |
| `downCompose(composeFile)`                          | `compose --file <file> down`                                                                 |
| `waitChildrenOrKill(children, timeoutMs)`           | 等子进程退出；超时则对仍活着的进程组发 `SIGKILL`                                             |
| `isChildAlive` / `waitChildExit` / `killChildGroup` | 子进程是否还在、等待退出、按进程组发信号                                                     |
| `startLocalWeb(entry, opts?)`                       | 本地开发：`tsx watch` 拉起 web；入口由调用方传入。有 `node.config.json` 则带 `--config-file` |
| `startLocalCli(command, opts?)`                     | 本地开发：按 scripts / bin / 文件顺序拉起 aomex CLI，`command` 如 `cron:start`               |

`startLocalWeb` / `startLocalCli` 的 `opts.gracefulShutdownMs` 默认值：`10_000`。会 `detached` 拉起子进程，并设置 `WHY_RUNNING_DELAY` 为该值减 2 秒。`tsx` 与 `@aomex-contrib/why-running` 由本包依赖。
