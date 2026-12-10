import { type ChildProcess, spawn, type SpawnOptions } from 'node:child_process';
import * as fs from 'node:fs';
import { Readable } from 'node:stream';
import { VirtualDisplay as CamoufoxVirtualDisplay } from 'camoufox';
import { i18n } from './i18n';

/** 冷启动的 Xvfb 可能要数秒才写回显示号。 */
const DISPLAYFD_TIMEOUT_MS = 30_000;

export type VirtualDisplay = {
  proc: ChildProcess;
  /** 例如 `:42`。启动失败、尚未分配时为空字符串。 */
  display: string;
};

export type SpawnFn = (
  command: string,
  args: readonly string[],
  options: SpawnOptions,
) => ChildProcess;

/**
 * 只取 Camoufox `VirtualDisplay` 的 Xvfb 参数和环境。
 * 不调用 `get()`：那条路径会套 `setpriv`。
 */
class CamoufoxDisplay extends CamoufoxVirtualDisplay {
  spec(): { args: string[]; env: NodeJS.ProcessEnv } {
    return {
      // `xvfbArgs` 不含 `-displayfd`，Camoufox 在 `get()` 里另加。
      args: ['-displayfd', '3', ...this.xvfbArgs],
      env: this.serverEnv(),
    };
  }
}

/**
 * 为本进程单独拉起一份 Xvfb。屏幕、扩展和环境变量用 Camoufox 的 virtual 显示配置。
 * `-displayfd 3` 由 Xvfb 原子挑选空闲显示号。
 * 关闭只在 Service `onDestroy` 最后调用 {@link stopVirtualDisplay}，不监听进程退出。
 */
export function startVirtualDisplay(spawnImpl: SpawnFn = spawn): Promise<VirtualDisplay> {
  const { args, env } = new CamoufoxDisplay().spec();
  const proc = spawnImpl('Xvfb', args, {
    // 第 4 项是子进程 fd 3，Xvfb 把选中的显示号写到这里。
    stdio: ['ignore', 'ignore', 'ignore', 'pipe'],
    env,
  });
  proc.unref();

  const pipe = proc.stdio[3];
  if (!(pipe instanceof Readable)) {
    stopVirtualDisplay({ proc, display: '' });
    return Promise.reject(new Error(i18n.t('xvfb_start_failed')));
  }

  return readDisplayNumber(proc, pipe).then((num) => ({ proc, display: `:${num}` }));
}

/**
 * 关掉这一份 Xvfb，并删掉它留下的锁和套接字。
 * 显式停止用 SIGKILL：进程来不及自行清理，锁文件要由这里删。
 * X11 套接字固定在 `/tmp`，不跟随 `TMPDIR`。
 */
export function stopVirtualDisplay(display: VirtualDisplay): void {
  const { proc } = display;
  if (proc.exitCode === null && proc.signalCode === null) {
    try {
      proc.kill('SIGKILL');
    } catch {
      // 已经退出。
    }
  }

  const num = display.display.startsWith(':') ? display.display.slice(1) : '';
  if (!/^\d+$/.test(num)) return;

  for (const stale of [`/tmp/.X${num}-lock`, `/tmp/.X11-unix/X${num}`]) {
    try {
      fs.unlinkSync(stale);
    } catch {
      // 不存在是正常情况。权限不够（号已被别人占用）也不能打断关闭。
    }
  }
}

/**
 * Xvfb 把 pid 写在 `/tmp/.X<n>-lock`（十进制，可带空格）。
 * 只认这个子进程的锁，避免删掉别人的显示。
 */
function displayClaimedBy(pid: number | undefined): string {
  if (!pid) return '';
  let names: string[] = [];
  try {
    names = fs.readdirSync('/tmp');
  } catch {
    return '';
  }
  for (const name of names) {
    const matched = /^\.X(\d+)-lock$/.exec(name);
    const num = matched?.[1];
    if (!num) continue;
    try {
      const text = fs.readFileSync(`/tmp/${name}`, 'utf8');
      if (Number.parseInt(text.trim(), 10) === pid) return `:${num}`;
    } catch {
      // 锁可能刚被删掉。
    }
  }
  return '';
}

function readDisplayNumber(proc: ChildProcess, stream: Readable): Promise<number> {
  return new Promise((resolve, reject) => {
    let buf = '';
    let settled = false;

    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      stream.removeAllListeners('data');
      stream.removeAllListeners('end');
      stream.removeAllListeners('error');
      stream.on('error', () => {});
      if ('destroy' in stream && typeof stream.destroy === 'function') stream.destroy();
      proc.removeListener('error', onError);
      fn();
    };

    const fail = (error: Error) =>
      finish(() => {
        // 管道上还没有显示号时，Xvfb 往往已经写下带本进程 pid 的锁。
        stopVirtualDisplay({ proc, display: displayClaimedBy(proc.pid) });
        reject(error);
      });

    const onError = (error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') {
        fail(new Error(i18n.t('xvfb_missing_command', { command: 'Xvfb' })));
        return;
      }
      fail(error);
    };

    const timer = setTimeout(() => {
      fail(new Error(i18n.t('xvfb_start_failed')));
    }, DISPLAYFD_TIMEOUT_MS);

    proc.once('error', onError);

    stream.on('data', (chunk: Buffer | string) => {
      buf += chunk.toString();
      if (!buf.includes('\n')) return;
      const parsed = Number.parseInt((buf.split('\n')[0] ?? '').trim(), 10);
      if (Number.isNaN(parsed)) {
        fail(new Error(i18n.t('xvfb_start_failed')));
        return;
      }
      finish(() => resolve(parsed));
    });

    stream.on('end', () => {
      if (!buf.includes('\n')) fail(new Error(i18n.t('xvfb_start_failed')));
    });

    stream.on('error', (error: unknown) => {
      fail(error instanceof Error ? error : new Error(String(error)));
    });
  });
}
