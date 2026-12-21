#!/usr/bin/env node
import process from 'node:process';
import { runCronStats } from './docker-cron-stats';
import { runCronStop } from './docker-cron-stop';
import { deleteFiles } from './build-delete-files';
import { esbuildMinify } from './build-esbuild-minify';
import { fixSourceMap } from './build-fix-source-map';

const usage = `usage: project-tools esbuild-minify <dir> <tsconfig>
       project-tools fix-source-map <dir>
       project-tools delete-files
       project-tools cron-stats <service>
       project-tools cron-stop <service>`;

const command = process.argv[2];
if (command === 'esbuild-minify') {
  const dir = process.argv[3];
  const tsconfigPath = process.argv[4];
  if (!dir || !tsconfigPath) {
    console.error(usage);
    process.exit(1);
  }
  await esbuildMinify(dir, tsconfigPath);
} else if (command === 'fix-source-map') {
  const dir = process.argv[3];
  if (!dir) {
    console.error(usage);
    process.exit(1);
  }
  fixSourceMap(dir);
} else if (command === 'delete-files') {
  deleteFiles();
} else if (command === 'cron-stats') {
  const service = process.argv[3];
  if (!service) {
    console.error(usage);
    process.exit(1);
  }
  process.exit(await runCronStats(service));
} else if (command === 'cron-stop') {
  const service = process.argv[3];
  if (!service) {
    console.error(usage);
    process.exit(1);
  }
  process.exit(await runCronStop(service));
} else {
  console.error(usage);
  process.exit(1);
}
