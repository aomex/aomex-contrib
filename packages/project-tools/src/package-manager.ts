import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

type PackageManager = 'pnpm' | 'yarn' | 'npm';

/** 解析后的 aomex CLI：项目 script、`@aomex/console/bin`，或兜底文件 */
export type AomexCli = { via: 'script' } | { via: 'bin' | 'file'; entry: string };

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

const readAomexScript = (cwd: string): boolean => {
  try {
    const pkg = JSON.parse(readFileSync(path.join(cwd, 'package.json'), 'utf8')) as {
      scripts?: { aomex?: unknown };
    };
    return typeof pkg.scripts?.aomex === 'string' && pkg.scripts.aomex.length > 0;
  } catch {
    return false;
  }
};

const resolveConsoleBin = (cwd: string): string | undefined => {
  try {
    return createRequire(pathToFileURL(path.join(cwd, 'package.json'))).resolve(
      '@aomex/console/bin',
    );
  } catch {
    return undefined;
  }
};

const consoleBinFile = (cwd: string): string =>
  path.join(cwd, 'node_modules/@aomex/console/bin.mjs');

/**
 * 解析 aomex CLI。
 * 顺序：项目 `scripts.aomex` → `@aomex/console/bin` → `node_modules/@aomex/console/bin.mjs`。
 */
export const resolveAomexCli = (cwd = process.cwd()): AomexCli => {
  if (readAomexScript(cwd)) return { via: 'script' };
  const bin = resolveConsoleBin(cwd);
  if (bin) return { via: 'bin', entry: bin };
  return { via: 'file', entry: consoleBinFile(cwd) };
};

/** pnpm / yarn 直接 `pnpm aomex`；npm 只能 `npm run aomex --` */
const pmScriptArgs = (pm: PackageManager, cliArgs: string[]): string[] =>
  pm === 'npm' ? ['run', 'aomex', '--', ...cliArgs] : ['aomex', ...cliArgs];

const defaultNodeArgs = (cwd: string): string[] =>
  existsSync(path.join(cwd, 'node.config.json'))
    ? ['--config-file=node.config.json']
    : [];

/** 给 spawn 用的最终命令；scripts / bin / 文件的分支只在这里做 */
export const resolveAomexSpawn = (
  cliArgs: string[],
  options: { cwd?: string; nodeArgs?: readonly string[] } = {},
): { command: string; args: string[]; shell: boolean } => {
  const cwd = options.cwd ?? process.cwd();
  const cli = resolveAomexCli(cwd);
  if (cli.via === 'script') {
    const pm = detectPackageManager(cwd);
    return {
      command: pm,
      args: pmScriptArgs(pm, cliArgs),
      shell: process.platform === 'win32',
    };
  }
  return {
    command: process.execPath,
    args: [...(options.nodeArgs ?? defaultNodeArgs(cwd)), cli.entry, ...cliArgs],
    shell: false,
  };
};

/** 容器内执行用的 shell 命令；路径收成相对 cwd，避免写进宿主机绝对路径 */
export const aomexShellCommand = (cliArgs: string[], cwd = process.cwd()): string => {
  const spawned = resolveAomexSpawn(cliArgs, { cwd });
  if (spawned.command !== process.execPath) {
    return [spawned.command, ...spawned.args].join(' ');
  }
  const entry = spawned.args.find((arg) => !arg.startsWith('-')) ?? '';
  const rel = path.relative(cwd, entry).replaceAll('\\', '/') || entry;
  const quoted = `'${rel.replaceAll("'", `'\\''`)}'`;
  return ['node', ...spawned.args.map((arg) => (arg === entry ? quoted : arg))].join(' ');
};

const spawnAomex = (
  cliArgs: string[],
  cwd = process.cwd(),
): ReturnType<typeof spawnSync> => {
  const spawned = resolveAomexSpawn(cliArgs, { cwd });
  return spawnSync(spawned.command, spawned.args, {
    cwd,
    stdio: 'inherit',
    shell: spawned.shell,
  });
};

export const runHostCron = (action: 'stats' | 'stop'): number => {
  const { status } = spawnAomex([`cron:${action}`]);
  const code = status ?? 1;
  return code === 130 || code === 137 ? 0 : code;
};
