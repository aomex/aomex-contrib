import { spawnSync } from 'node:child_process';
import process from 'node:process';

let cachedDockerCmd: string[] | undefined;

/** @returns 如 `['docker']` 或 `['sudo', 'docker']` */
export const dockerCmd = (): string[] => {
  if (cachedDockerCmd) return cachedDockerCmd;
  if (spawnSync('docker', ['info'], { stdio: 'ignore' }).status === 0) {
    return (cachedDockerCmd = ['docker']);
  }
  if (spawnSync('sudo', ['-n', 'docker', 'info'], { stdio: 'ignore' }).status === 0) {
    return (cachedDockerCmd = ['sudo', 'docker']);
  }
  // 可能要输入密码：stdio inherit 才能提示
  if (spawnSync('sudo', ['docker', 'info'], { stdio: 'inherit' }).status === 0) {
    return (cachedDockerCmd = ['sudo', 'docker']);
  }
  console.error('docker unavailable (need docker permission or sudo)');
  process.exit(1);
};
