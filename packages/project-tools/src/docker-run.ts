import { spawnSync, type SpawnSyncOptions } from 'node:child_process';
import process from 'node:process';
import { dockerCmd } from './docker-cmd';

export type RunDockerOptions = {
  /** 非 0 时是否 `process.exit`。默认值：`true` */
  exitOnError?: boolean;
} & SpawnSyncOptions;

export const runDocker = (args: string[], opts: RunDockerOptions = {}): number => {
  const { exitOnError = true, ...spawnOpts } = opts;
  const cmd = dockerCmd();
  const bin = cmd[0];
  if (!bin) {
    console.error('docker unavailable (need docker permission or sudo)');
    process.exit(1);
  }
  const result = spawnSync(bin, [...cmd.slice(1), ...args], {
    stdio: 'inherit',
    ...spawnOpts,
  });
  const code = result.status ?? 1;
  if (exitOnError && code !== 0) process.exit(code);
  return code;
};
