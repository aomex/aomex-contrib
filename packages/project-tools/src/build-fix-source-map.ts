import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

/**
 * 把 `dir` 下各 `.js.map` 的 `sources` 收成文件名，便于运行时按产物旁的源文件定位。
 */
export const fixSourceMap = (dir: string): void => {
  const baseDir = path.resolve(dir);
  const files = readdirSync(baseDir, { encoding: 'utf8', recursive: true });

  for (const file of files) {
    if (!file.endsWith('.js.map')) continue;
    const fullPath = path.join(baseDir, file);
    const content = JSON.parse(readFileSync(fullPath, 'utf8')) as {
      sources: string[];
    };
    content.sources = content.sources.map((sourceFile) => path.basename(sourceFile));
    writeFileSync(fullPath, JSON.stringify(content));
  }
};
