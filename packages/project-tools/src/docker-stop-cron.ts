import { type SpawnSyncOptions } from 'node:child_process';
import process from 'node:process';
import { composeServiceContainerIds } from './docker-compose-files';
import { runDocker, type RunDockerOptions } from './docker-run';
import { aomexShellCommand } from './package-manager';

/** aomex cron:stop：常以 130（SIGINT）结束；也可能是 137（SIGKILL） */
const isIgnorableCronCliExit = (code: number): boolean =>
  code === 0 || code === 130 || code === 137;

/** docker update 成功会打印容器 id；只藏 stdout，stderr 仍可见 */
const dockerUpdateStdio = {
  stdio: ['inherit', 'ignore', 'inherit'] as SpawnSyncOptions['stdio'],
};

type DockerError = Error & { exitCode: number };

/** 失败抛错（带 exitCode），便于 finally；勿在此 process.exit */
const runDockerOrThrow = (args: string[], opts: RunDockerOptions = {}): void => {
  const code = runDocker(args, { exitOnError: false, ...opts });
  if (code !== 0) {
    const err = new Error(`docker ${args.join(' ')} exited ${code}`) as DockerError;
    err.exitCode = code;
    throw err;
  }
};

const exitCodeOf = (err: unknown): number =>
  err && typeof err === 'object' && 'exitCode' in err && typeof err.exitCode === 'number'
    ? err.exitCode
    : 1;

/** 停 cron 并写回 restart；返回退出码，由调用方决定是否 `process.exit` */
export const stopCronWithProgress = async (
  composeFile: string,
  aomexExec: string,
  service: string,
): Promise<number> => {
  // 兼容既有部署脚本传入的包管理器前缀；实际命令按 scripts / bin / 文件解析
  void aomexExec;
  const containerIds = composeServiceContainerIds(composeFile, service);
  // 无 running 容器时 exec 会失败，由调用方（如 cron:stop 脚本）自行处理空列表
  if (containerIds.length === 0) return 0;
  let exitCode = 0;
  // 进度表 / 等待排空时 Ctrl+C 勿让 Node 被信号打死，否则 finally 写不回 unless-stopped
  const ignoreSigint = (): void => {};
  process.on('SIGINT', ignoreSigint);
  try {
    for (const id of containerIds) {
      runDockerOrThrow(['update', '--restart=no', id], dockerUpdateStdio);
    }
    // exit 130/137 可忽略；停机指令已发出，随后 compose stop
    const stopCommand = aomexShellCommand(['cron:stop']);
    const stopCli = runDocker(
      [
        'compose',
        '--file',
        composeFile,
        'exec',
        '-it',
        service,
        '/bin/sh',
        '-c',
        stopCommand,
      ],
      { exitOnError: false },
    );
    if (!isIgnorableCronCliExit(stopCli)) {
      const err = new Error(
        `docker compose --file ${composeFile} exec ${service} ${stopCommand} exited ${stopCli}`,
      ) as DockerError;
      err.exitCode = stopCli;
      throw err;
    }
    // cron:stop 返回后主进程多已在退出；compose stop 用默认宽限收尾并定 desired=stopped
    runDockerOrThrow(['compose', '--file', composeFile, 'stop', service]);
  } catch (err) {
    exitCode = exitCodeOf(err);
  } finally {
    // stop 不删容器；无论成败都写回 unless-stopped（process.exit 不会跑 finally，故上面只抛错）
    for (const id of containerIds) {
      const code = runDocker(['update', '--restart=unless-stopped', id], {
        exitOnError: false,
        ...dockerUpdateStdio,
      });
      if (code !== 0 && exitCode === 0) exitCode = code;
    }
    process.off('SIGINT', ignoreSigint);
  }
  return exitCode;
};
