import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { dockerCmd } from './docker-cmd';
import { runDocker } from './docker-run';

/** 拉起指定 compose，等到 healthy；`ps` 含 unhealthy 则以 1 退出 */
export const upCompose = (composeFile: string): void => {
  runDocker(['compose', '--file', composeFile, 'up', '--wait']);
  const cmd = dockerCmd();
  const bin = cmd[0];
  if (!bin) {
    console.error('docker unavailable (need docker permission or sudo)');
    process.exit(1);
  }
  const result = spawnSync(
    bin,
    [...cmd.slice(1), 'compose', '--file', composeFile, 'ps'],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] },
  );
  const code = result.status ?? 1;
  if (code !== 0) process.exit(code);
  if ((result.stdout ?? '').includes('unhealthy')) process.exit(1);
};

/** 停掉指定 compose 并移除容器 / 网络 */
export const downCompose = (composeFile: string): void => {
  runDocker(['compose', '--file', composeFile, 'down']);
};
