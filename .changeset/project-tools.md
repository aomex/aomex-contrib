---
'@aomex-contrib/project-tools': minor
---

新包：Aomex 项目的 Docker 构建、部署与本地 start 辅助。

- CLI `project-tools`：`esbuild-minify` 原地压缩、`fix-source-map` 修正 source map、`delete-files` 清理生产依赖、`cron-stats` / `cron-stop` 做 cron 运维
- 部署可 `import`：`runDocker`、`resolveDockerComposeFiles` / `requireRunningCronComposeFiles`、`stopCronWithProgress`（返回退出码）、`runCronStats` / `runCronStop`
- 本地 start 可 `import`：`upCompose` / `downCompose`、`startLocalWeb` / `startLocalCli`、`waitChildrenOrKill`
