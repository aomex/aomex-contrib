import { execFile } from 'node:child_process';
import { readdir, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { Caching } from '@aomex/cache';
import { CacheMemoryAdapter } from '@aomex/cache/memory';
import { ensureI18nLanguage, I18n } from '@aomex/common';
import { afterEach, expect, test } from 'vitest';

const execFileAsync = promisify(execFile);

const pkgRoot = fileURLToPath(new URL('..', import.meta.url));
const outDir = join(pkgRoot, 'node_modules/.tmp-i18n-build');

afterEach(async () => {
  await rm(outDir, { recursive: true, force: true });
});

test('tsdown 把语言包编译到 dist/locales，发布入口能加载日文', async () => {
  await execFileAsync(
    'pnpm',
    ['exec', 'tsdown', '--out-dir', outDir, '--sourcemap', 'true'],
    { cwd: pkgRoot },
  );

  const localeEntries = await readdir(join(outDir, 'locales'));
  const localeFiles = localeEntries.filter((file) => file.endsWith('.js'));
  expect(localeFiles.length).toBeGreaterThan(60);
  expect(localeFiles).toContain('ja-jp.js');
  expect(localeFiles).toContain('en-us.js');
  expect(localeFiles).toContain('zh-cn.js');
  expect(localeFiles).toContain('zh-tw.js');
  expect(localeEntries.some((file) => file.endsWith('.map'))).toBe(false);
  expect(await readdir(outDir)).toContain('index.js.map');

  const indexJs = await readFile(join(outDir, 'index.js'), 'utf8');
  expect(indexJs).toContain('loadI18nLocale');

  const dtsFiles = (await readdir(outDir, { recursive: true })).filter((file) =>
    String(file).endsWith('.d.ts'),
  );
  expect(dtsFiles).toEqual(['index.d.ts']);

  const ja = (await import(pathToFileURL(join(outDir, 'locales/ja-jp.js')).href)) as {
    default: { app_id_empty: string };
  };
  expect(ja.default.app_id_empty).toBe('appId は空にできません');

  const { WechatOpenOAuth2Client } = (await import(
    pathToFileURL(join(outDir, 'index.js')).href
  )) as typeof import('../src');

  await ensureI18nLanguage('ja-JP');
  await I18n.provider('ja-JP', async () => {
    expect(
      () =>
        new WechatOpenOAuth2Client({
          scopes: ['snsapi_login'],
          appId: '',
          appSecret: 'secret',
          redirectUri: 'https://example.com/cb',
          store: new Caching(new CacheMemoryAdapter()),
          onProfile: async () => ({}),
        }),
    ).toThrow('appId は空にできません');
  });
}, 30_000);
