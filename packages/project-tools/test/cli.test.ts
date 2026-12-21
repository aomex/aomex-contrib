import { spawn, spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { deleteFiles } from '../src/build-delete-files';
import { esbuildMinify } from '../src/build-esbuild-minify';
import { fixSourceMap } from '../src/build-fix-source-map';
import { resolveAomexCli } from '../src/package-manager';
import {
  downCompose,
  isChildAlive,
  killChildGroup,
  requireRunningCronComposeFiles,
  resolveDockerComposeFiles,
  runDocker,
  startLocalCli,
  startLocalWeb,
  stopCronWithProgress,
  upCompose,
  waitChildrenOrKill,
} from '../src/index';

const pkgRoot = path.join(import.meta.dirname, '..');
const binPath = path.join(pkgRoot, 'src/bin.ts');
/** Windows 上 `.bin/tsx` 是无扩展名 shim，`spawnSync` 跑不起来；改由 node 直接执行 tsx CLI */
const tsxCli = fileURLToPath(import.meta.resolve('tsx/cli'));

const runCli = (...args: string[]) =>
  spawnSync(process.execPath, [tsxCli, binPath, ...args], {
    encoding: 'utf8',
  });

const withTempDir = async (fn: (dir: string) => void | Promise<void>) => {
  const dir = mkdtempSync(path.join(tmpdir(), 'project-tools-'));
  try {
    await fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
};

test('未知子命令打印 usage 并以 1 退出', () => {
  const result = runCli('nope');
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('usage: project-tools esbuild-minify <dir> <tsconfig>');
  expect(result.stderr).toContain('project-tools fix-source-map <dir>');
  expect(result.stderr).toContain('project-tools cron-stats <service>');
  expect(result.stderr).toContain('project-tools cron-stop <service>');
});

test('cron-stats 缺少服务名时以 1 退出', () => {
  const result = runCli('cron-stats');
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('project-tools cron-stats <service>');
});

test('cron-stop 缺少服务名时以 1 退出', () => {
  const result = runCli('cron-stop');
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('project-tools cron-stop <service>');
});

test('esbuild-minify 缺少路径时以 1 退出', () => {
  const result = runCli('esbuild-minify');
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('project-tools esbuild-minify <dir> <tsconfig>');
});

test('esbuild-minify 原地压缩并写出 map', async () => {
  await withTempDir(async (dir) => {
    const outDir = path.join(dir, 'out');
    const tsconfigPath = path.join(dir, 'tsconfig.json');
    mkdirSync(outDir);
    writeFileSync(
      tsconfigPath,
      JSON.stringify({ compilerOptions: { target: 'es2024' } }),
    );
    writeFileSync(
      path.join(outDir, 'hello.js'),
      'export const greet = (name) => {\n  debugger;\n  return `hi ${name}`;\n};\n',
    );

    await esbuildMinify(outDir, tsconfigPath);

    const minified = readFileSync(path.join(outDir, 'hello.js'), 'utf8');
    expect(minified).not.toContain('debugger');
    expect(minified).toContain('greet');
    expect(minified).not.toMatch(/\n {2}/);
    expect(existsSync(path.join(outDir, 'hello.js.map'))).toBe(true);
  });
});

test('fix-source-map 把 sources 收成文件名', async () => {
  await withTempDir((dir) => {
    const outDir = path.join(dir, 'out/nested');
    mkdirSync(outDir, { recursive: true });
    writeFileSync(
      path.join(outDir, 'hello.js.map'),
      JSON.stringify({
        version: 3,
        sources: ['../../src/nested/hello.ts', '/abs/hello.ts'],
        mappings: '',
      }),
    );

    fixSourceMap(path.join(dir, 'out'));

    const map = JSON.parse(readFileSync(path.join(outDir, 'hello.js.map'), 'utf8')) as {
      sources: string[];
    };
    expect(map.sources).toEqual(['hello.ts', 'hello.ts']);
  });
});

test('delete-files 在非 pnpm 项目只剥 node_modules 声明与 map', async () => {
  await withTempDir((dir) => {
    writeFileSync(path.join(dir, 'package-lock.json'), '{}');
    const nm = path.join(dir, 'node_modules');
    mkdirSync(path.join(nm, '@types/node'), { recursive: true });
    mkdirSync(path.join(nm, 'foo'), { recursive: true });
    writeFileSync(path.join(nm, '@types/node/index.d.ts'), 'export {}');
    writeFileSync(path.join(nm, 'foo/index.js'), 'export {}');
    writeFileSync(path.join(nm, 'foo/index.js.map'), '{}');
    writeFileSync(path.join(nm, 'foo/index.d.ts'), 'export {}');
    writeFileSync(path.join(nm, 'foo/index.d.ts.map'), '{}');

    const prevAgent = process.env['npm_config_user_agent'];
    process.env['npm_config_user_agent'] = 'npm/12.0.0 node/v26.13.0';
    try {
      deleteFiles(dir);
    } finally {
      if (prevAgent === undefined) delete process.env['npm_config_user_agent'];
      else process.env['npm_config_user_agent'] = prevAgent;
    }

    expect(existsSync(path.join(nm, '@types'))).toBe(false);
    expect(existsSync(path.join(nm, 'foo/index.js'))).toBe(true);
    expect(existsSync(path.join(nm, 'foo/index.js.map'))).toBe(false);
    expect(existsSync(path.join(nm, 'foo/index.d.ts'))).toBe(false);
    expect(existsSync(path.join(nm, 'foo/index.d.ts.map'))).toBe(false);
  });
});

test('docker 导出部署脚本需要的函数', () => {
  expect(typeof runDocker).toBe('function');
  expect(typeof resolveDockerComposeFiles).toBe('function');
  expect(typeof stopCronWithProgress).toBe('function');
  expect(typeof requireRunningCronComposeFiles).toBe('function');
});

test('local 导出本地 start 需要的函数', () => {
  expect(typeof upCompose).toBe('function');
  expect(typeof downCompose).toBe('function');
  expect(typeof waitChildrenOrKill).toBe('function');
  expect(typeof startLocalWeb).toBe('function');
  expect(typeof startLocalCli).toBe('function');
});

const stopDetached = (child: ReturnType<typeof startLocalWeb>) => {
  killChildGroup(child, 'SIGKILL');
};

test('startLocalWeb 有 node.config.json 时带 --config-file', async () => {
  await withTempDir(async (dir) => {
    const prev = process.cwd();
    process.chdir(dir);
    try {
      const withoutConfig = startLocalWeb('src/web.ts', { gracefulShutdownMs: 10_000 });
      try {
        expect(withoutConfig.spawnargs).not.toContain('--config-file=node.config.json');
        expect(withoutConfig.spawnargs).toContain('watch');
        expect(withoutConfig.spawnargs).toContain('--include=src');
        expect(withoutConfig.spawnargs).toContain('src/web.ts');
      } finally {
        stopDetached(withoutConfig);
      }

      writeFileSync(path.join(dir, 'node.config.json'), '{}');
      const withConfig = startLocalWeb('src/app.ts', { gracefulShutdownMs: 10_000 });
      try {
        expect(withConfig.spawnargs).toContain('--config-file=node.config.json');
        expect(withConfig.spawnargs).toContain('src/app.ts');
      } finally {
        stopDetached(withConfig);
      }
    } finally {
      process.chdir(prev);
    }
  });
});

test('resolveAomexCli 优先 scripts，再 bin，最后文件', async () => {
  await withTempDir((dir) => {
    expect(resolveAomexCli(dir)).toEqual({
      via: 'file',
      entry: path.join(dir, 'node_modules/@aomex/console/bin.mjs'),
    });

    const binDir = path.join(dir, 'node_modules/@aomex/console');
    mkdirSync(binDir, { recursive: true });
    writeFileSync(
      path.join(binDir, 'package.json'),
      JSON.stringify({ name: '@aomex/console', exports: { './bin': './bin.mjs' } }),
    );
    writeFileSync(path.join(binDir, 'bin.mjs'), 'export {}\n');
    writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: 'app' }));
    expect(resolveAomexCli(dir)).toEqual({
      via: 'bin',
      entry: realpathSync(path.join(binDir, 'bin.mjs')),
    });

    writeFileSync(
      path.join(dir, 'package.json'),
      JSON.stringify({
        name: 'app',
        scripts: { aomex: 'node ./node_modules/@aomex/console/bin.mjs' },
      }),
    );
    expect(resolveAomexCli(dir)).toEqual({ via: 'script' });
  });
});

test('startLocalCli 把子命令传给 console bin', async () => {
  await withTempDir(async (dir) => {
    const prev = process.cwd();
    process.chdir(dir);
    try {
      const child = startLocalCli('cron:start', { gracefulShutdownMs: 10_000 });
      try {
        expect(child.spawnargs.at(-1)).toBe('cron:start');
        expect(
          child.spawnargs.some((arg) =>
            arg.replaceAll('\\', '/').includes('@aomex/console'),
          ),
        ).toBe(true);
      } finally {
        stopDetached(child);
      }
    } finally {
      process.chdir(prev);
    }
  });
});

test('startLocalCli 有 scripts.aomex 时走包管理器', async () => {
  await withTempDir(async (dir) => {
    writeFileSync(
      path.join(dir, 'package.json'),
      JSON.stringify({
        name: 'app',
        scripts: { aomex: 'node ./node_modules/@aomex/console/bin.mjs' },
      }),
    );
    const prev = process.cwd();
    process.chdir(dir);
    try {
      const child = startLocalCli('cron:start', { gracefulShutdownMs: 10_000 });
      try {
        // Windows `shell: true` 时 spawnargs 会变成 cmd.exe + 整段命令
        const spawned = child.spawnargs.join(' ');
        expect(spawned).toContain('aomex');
        expect(spawned).toContain('cron:start');
      } finally {
        stopDetached(child);
      }
    } finally {
      process.chdir(prev);
    }
  });
});

test('waitChildrenOrKill 等到子进程退出', async () => {
  const child = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 30)'], {
    stdio: 'ignore',
  });
  await waitChildrenOrKill([child], 1_000);
  expect(isChildAlive(child)).toBe(false);
});

test('waitChildrenOrKill 超时后强杀仍在跑的子进程', async () => {
  const child = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 10_000)'], {
    detached: true,
    stdio: 'ignore',
  });
  await waitChildrenOrKill([child], 50);
  expect(isChildAlive(child)).toBe(false);
});
