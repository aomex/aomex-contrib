import { resolveDockerComposeFiles } from './docker-compose-files';
import { aomexShellCommand, runHostCron } from './package-manager';
import { runDocker } from './docker-run';

/**
 * cron stats：有部署容器走 compose，否则走宿主机 `aomex cron:stats`。
 * 返回退出码，由调用方决定是否 `process.exit`。
 */
export const runCronStats = async (service: string): Promise<number> => {
  try {
    const composeFiles = resolveDockerComposeFiles(service);
    if (composeFiles.length === 0) {
      // 没有部署 cron 容器：走本地宿主机进程
      return runHostCron('stats');
    }

    const command = aomexShellCommand(['cron:stats']);
    // aomex cron:stats 常以 130（SIGINT）结束，忽略
    for (const composeFile of composeFiles) {
      runDocker(
        [
          'compose',
          '--file',
          composeFile,
          'exec',
          '-it',
          service,
          '/bin/sh',
          '-c',
          command,
        ],
        { exitOnError: false },
      );
    }
    return 0;
  } catch {
    // 双 Ctrl+C / cron 已退出等：把失败码交给调用方
    return 1;
  }
};
