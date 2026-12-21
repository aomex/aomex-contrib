import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import * as esbuild from 'esbuild';

/**
 * 原地压缩 `dir` 下的 `.js`（不 bundle），并写出 source map。
 * 目标语法取 `tsconfigPath` 的 `compilerOptions.target`，缺省 `esnext`。
 */
export const esbuildMinify = async (dir: string, tsconfigPath: string): Promise<void> => {
  const tsconfig = JSON.parse(readFileSync(tsconfigPath, 'utf8')) as {
    compilerOptions?: { target?: string };
  };
  const target = tsconfig.compilerOptions?.target ?? 'esnext';

  const baseDir = path.resolve(dir);
  const entryPoints = readdirSync(baseDir, { encoding: 'utf8', recursive: true })
    .filter((file) => file.endsWith('.js'))
    .map((file) => path.join(baseDir, file));

  if (entryPoints.length === 0) {
    console.error(`No .js files found in ${dir}`);
    process.exit(1);
  }

  await esbuild.build({
    absWorkingDir: process.cwd(),
    entryPoints,
    outdir: baseDir,
    outbase: baseDir,
    allowOverwrite: true,
    minify: true,
    keepNames: true,
    sourcemap: true,
    sourcesContent: false,
    legalComments: 'none',
    drop: ['debugger'],
    charset: 'utf8',
    target,
    platform: 'node',
    format: 'esm',
    logLevel: 'info',
  });
};
