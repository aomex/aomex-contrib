import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

type PackageManager = 'pnpm' | 'yarn' | 'npm';

/** 优先看调用方的 user agent，再看锁文件。 */
const detectPackageManager = (cwd: string): PackageManager => {
  const userAgent = process.env['npm_config_user_agent'] ?? '';
  if (userAgent.startsWith('pnpm')) return 'pnpm';
  if (userAgent.startsWith('yarn')) return 'yarn';
  if (userAgent.startsWith('npm')) return 'npm';
  if (existsSync(path.join(cwd, 'pnpm-lock.yaml'))) return 'pnpm';
  if (existsSync(path.join(cwd, 'yarn.lock'))) return 'yarn';
  return 'npm';
};

export const aomexExec = (): string => {
  const pm = detectPackageManager(process.cwd());
  return pm === 'npm' ? 'npm exec --' : pm;
};

export const runHostCron = (action: 'stats' | 'stop'): number => {
  const pm = detectPackageManager(process.cwd());
  const { status } =
    pm === 'npm'
      ? spawnSync('npm', ['exec', '--', 'aomex', `cron:${action}`], {
          stdio: 'inherit',
        })
      : spawnSync(pm, ['aomex', `cron:${action}`], { stdio: 'inherit' });
  const code = status ?? 1;
  return code === 130 || code === 137 ? 0 : code;
};
