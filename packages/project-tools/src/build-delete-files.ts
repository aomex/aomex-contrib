import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, readdirSync, rmSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const removableSuffixes = [
  '.js.map',
  '.mjs.map',
  '.cjs.map',
  '.css.map',
  '.d.ts.map',
  '.d.mts.map',
  '.d.cts.map',
  '.d.ts',
  '.d.mts',
  '.d.cts',
];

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

const stripNodeModules = (nodeModulesDir: string): void => {
  rmSync(path.join(nodeModulesDir, '@types'), { recursive: true, force: true });

  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir)) {
      const fullPath = path.join(dir, entry);
      const stat = lstatSync(fullPath);
      if (stat.isSymbolicLink()) {
        continue;
      }
      if (stat.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (stat.isFile() && removableSuffixes.some((suffix) => entry.endsWith(suffix))) {
        unlinkSync(fullPath);
      }
    }
  };

  walk(nodeModulesDir);
};

/**
 * 生产安装之后清理镜像体积：pnpm 删掉 store（避免 hardlink 把声明文件留在层里），
 * 再去掉 `node_modules` 里的 `@types`、source map 与 `.d.ts` / `.d.mts` / `.d.cts`。
 */
export const deleteFiles = (cwd = process.cwd()): void => {
  if (detectPackageManager(cwd) === 'pnpm') {
    const storePath = execFileSync('pnpm', ['store', 'path'], {
      cwd,
      encoding: 'utf8',
    }).trim();
    rmSync(storePath, { recursive: true, force: true });
  }

  const nodeModulesDir = path.resolve(cwd, 'node_modules');
  stripNodeModules(nodeModulesDir);
};
