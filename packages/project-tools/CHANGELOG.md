# @aomex-contrib/project-tools

## 0.1.1

### Patch Changes

- [`accb075`](https://github.com/aomex/aomex-contrib/commit/accb07548b18c9bc0bc531a83b4e94bcdd13bca2) Thanks [@geekact](https://github.com/geekact)! - 统一 aomex CLI 解析：优先项目 `scripts.aomex`，再找 `@aomex/console/bin`，最后回退到 `node_modules/@aomex/console/bin.mjs`。

## 0.1.0

### Minor Changes

- [`eed16af`](https://github.com/aomex/aomex-contrib/commit/eed16afea4298716194165cb72bc61c49d412db1) Thanks [@geekact](https://github.com/geekact)! - 新包：Aomex 项目的 Docker 构建、部署与本地 start 辅助。

  - CLI `project-tools`：`esbuild-minify` 原地压缩、`fix-source-map` 修正 source map、`delete-files` 清理生产依赖、`cron-stats` / `cron-stop` 做 cron 运维
  - 部署可 `import`：`runDocker`、`resolveDockerComposeFiles` / `requireRunningCronComposeFiles`、`stopCronWithProgress`（返回退出码）、`runCronStats` / `runCronStop`
  - 本地 start 可 `import`：`upCompose` / `downCompose`、`startLocalWeb` / `startLocalCli`、`waitChildrenOrKill`
