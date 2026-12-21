import { spawn, type ChildProcess, type SpawnOptions } from 'node:child_process';
import { existsSync } from 'node:fs';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { resolveAomexSpawn } from './package-manager';

export type StartLocalOptions = {
  /** 优雅退出等待毫秒。默认值：`10_000` */
  gracefulShutdownMs?: number;
};

const DEFAULT_GRACEFUL_SHUTDOWN_MS = 10_000;

/** 有 `node.config.json` 才带 `--config-file`；勿塞 NODE_OPTIONS，否则会整份顶掉 config 的 nodeOptions */
const localDevNodeArgs = (): string[] => {
  const args: string[] = [];
  if (existsSync('node.config.json')) {
    args.push('--config-file=node.config.json');
  }
  args.push(
    '--trace-warnings',
    '--import',
    fileURLToPath(import.meta.resolve('@aomex-contrib/why-running/register')),
  );
  return args;
};

const localDevSpawnOpts = (gracefulShutdownMs: number): SpawnOptions => ({
  // 避免终端 SIGINT 同时打到子进程
  detached: true,
  stdio: ['ignore', 'inherit', 'inherit'],
  env: {
    ...process.env,
    // WHY_RUNNING_DELAY 须小于强杀超时
    WHY_RUNNING_DELAY: String(gracefulShutdownMs - 2_000),
  },
});

const gracefulMs = (opts: StartLocalOptions): number =>
  opts.gracefulShutdownMs ?? DEFAULT_GRACEFUL_SHUTDOWN_MS;

/**
 * 本地开发拉起 web：`tsx watch` 指定入口。
 * `node --watch` 会监听到 volumes，所以走 tsx。
 */
export const startLocalWeb = (
  entry: string,
  opts: StartLocalOptions = {},
): ChildProcess =>
  spawn(
    process.execPath,
    [
      ...localDevNodeArgs(),
      fileURLToPath(import.meta.resolve('tsx/cli')),
      'watch',
      '--include=src',
      '--include=.env',
      entry,
    ],
    localDevSpawnOpts(gracefulMs(opts)),
  );

/** 本地开发拉起 aomex CLI，例如 `cron:start` */
export const startLocalCli = (
  command: string,
  opts: StartLocalOptions = {},
): ChildProcess => {
  const spawned = resolveAomexSpawn([command], { nodeArgs: localDevNodeArgs() });
  return spawn(spawned.command, spawned.args, {
    ...localDevSpawnOpts(gracefulMs(opts)),
    shell: spawned.shell,
  });
};
