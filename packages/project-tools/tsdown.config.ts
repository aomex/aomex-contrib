import { defineConfig } from '../../tsdown.shared.ts';

export default defineConfig({
  entry: ['src/bin.ts', 'src/index.ts'],
  sourcemap: true,
  clean: true,
  format: ['esm'],
  platform: 'node',
  fixedExtension: false,
  tsconfig: '../../tsconfig.json',
  target: 'node26',
  shims: false,
  dts: true,
});
