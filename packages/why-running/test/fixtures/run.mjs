import { pathToFileURL } from 'node:url';
import { tsImport } from 'tsx/esm/api';

const fixture = process.argv[2];
if (!fixture) {
  throw new Error('缺少 fixture 路径');
}

if (process.env['WHY_IMPORT_REGISTER'] === '1') {
  await tsImport(new URL('../../src/register.ts', import.meta.url).href, import.meta.url);
}

await tsImport(pathToFileURL(fixture).href, import.meta.url);
