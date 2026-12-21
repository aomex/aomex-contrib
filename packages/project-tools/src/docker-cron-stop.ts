import { resolveDockerComposeFiles } from './docker-compose-files';
import { aomexExec, runHostCron } from './package-manager';
import { stopCronWithProgress } from './docker-stop-cron';

/**
 * cron stop：有部署容器走 compose，否则走宿主机 `aomex cron:stop`。
 * 返回退出码，由调用方决定是否 `process.exit`。
 */
export const runCronStop = async (service: string): Promise<number> => {
  try {
    const composeFiles = resolveDockerComposeFiles(service);
    if (composeFiles.length === 0) {
      // 没有部署 cron 容器：走本地宿主机进程
      return runHostCron('stop');
    }

    const exec = aomexExec();
    let exitCode = 0;
    for (const composeFile of composeFiles) {
      const code = await stopCronWithProgress(composeFile, exec, service);
      if (code !== 0 && exitCode === 0) exitCode = code;
    }
    return exitCode;
  } catch {
    // 双 Ctrl+C / cron 已退出等：把失败码交给调用方
    return 1;
  }
};
