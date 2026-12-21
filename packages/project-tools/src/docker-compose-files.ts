import { spawnSync } from 'node:child_process';
import { globSync } from 'node:fs';
import process from 'node:process';
import { dockerCmd } from './docker-cmd';

export const composeServiceContainerIds = (
  composeFile: string,
  serviceName?: string,
): string[] => {
  const cmd = dockerCmd();
  const bin = cmd[0];
  if (!bin) return [];
  const result = spawnSync(
    bin,
    [
      ...cmd.slice(1),
      'compose',
      '--file',
      composeFile,
      'ps',
      '-q',
      ...(serviceName ? [serviceName] : []),
    ],
    { encoding: 'utf8' },
  );
  if (result.status !== 0) return [];
  return (result.stdout ?? '').trim().split(/\s+/).filter(Boolean);
};

/** 当前目录下 `docker-compose-*.yml`（不含本地 `docker-compose.yml`）。 */
const listDockerComposeFiles = (): string[] => globSync('docker-compose-*.yml').sort();

/**
 * 探测哪份 `docker-compose-*.yml` 里有容器在跑。
 * 多份 compose 默认可能共用目录名作 project，ps 会命中同一容器；按容器 id 去重，避免 stats/stop 跑两遍。
 * 传入 `serviceName` 时只看该服务；省略则不过滤服务。
 */
export const resolveDockerComposeFiles = (serviceName?: string): string[] => {
  const seen = new Set<string>();
  return listDockerComposeFiles().filter((composeFile) => {
    const ids = composeServiceContainerIds(composeFile, serviceName);
    if (ids.length === 0) return false;
    const key = ids.slice().sort().join(',');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

/** 探测正在跑指定服务的 compose；没有则打印一次并按调用方退出码结束 */
export const requireRunningCronComposeFiles = (
  service: string,
  emptyExitCode: number,
): string[] => {
  const candidates = listDockerComposeFiles();
  const running = resolveDockerComposeFiles(service);
  if (running.length === 0) {
    const checked =
      candidates.length > 0 ? candidates.join(' / ') : 'docker-compose-*.yml';
    console.error(`no running ${service} service (checked ${checked})`);
    process.exit(emptyExitCode);
  }
  return running;
};
