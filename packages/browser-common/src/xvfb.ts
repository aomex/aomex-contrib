import { type ChildProcess, spawn, type SpawnOptions } from 'node:child_process';
import * as fs from 'node:fs';
import { Readable } from 'node:stream';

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

/** 启动失败时的文案；由各浏览器包注入 i18n */
export type VirtualDisplayMessages = {
  startFailed: string;
  missingCommand: (command: string) => string;
};

export type StartVirtualDisplayOptions = {
  /** 传给 `Xvfb` 的参数（须含 `-displayfd 3`） */
  args: readonly string[];
  env?: NodeJS.ProcessEnv;
  messages: VirtualDisplayMessages;
  spawnImpl?: SpawnFn;
};

/**
 * 按给定参数为本进程单独拉起一份 Xvfb。
 * `-displayfd 3` 由 Xvfb 原子挑选空闲显示号。
 * 关闭只在 Service `onDestroy` 最后调用 {@link stopVirtualDisplay}，不监听进程退出。
 */
export function startVirtualDisplay(
  options: StartVirtualDisplayOptions,
): Promise<VirtualDisplay> {
  const spawnImpl = options.spawnImpl ?? spawn;
  const proc = spawnImpl('Xvfb', options.args, {
    // 第 4 项是子进程 fd 3，Xvfb 把选中的显示号写到这里。
    stdio: ['ignore', 'ignore', 'ignore', 'pipe'],
    ...(options.env ? { env: options.env } : null),
  });
  proc.unref();

  const pipe = proc.stdio[3];
  if (!(pipe instanceof Readable)) {
    stopVirtualDisplay({ proc, display: '' });
    return Promise.reject(new Error(options.messages.startFailed));
  }

  return readDisplayNumber(proc, pipe, options.messages).then((num) => ({
    proc,
    display: `:${num}`,
  }));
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

function readDisplayNumber(
  proc: ChildProcess,
  stream: Readable,
  messages: VirtualDisplayMessages,
): Promise<number> {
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
        fail(new Error(messages.missingCommand('Xvfb')));
        return;
      }
      fail(error);
    };

    const timer = setTimeout(() => {
      fail(new Error(messages.startFailed));
    }, DISPLAYFD_TIMEOUT_MS);

    proc.once('error', onError);

    stream.on('data', (chunk: Buffer | string) => {
      buf += chunk.toString();
      if (!buf.includes('\n')) return;
      const parsed = Number.parseInt((buf.split('\n')[0] ?? '').trim(), 10);
      if (Number.isNaN(parsed)) {
        fail(new Error(messages.startFailed));
        return;
      }
      finish(() => resolve(parsed));
    });

    stream.on('end', () => {
      if (!buf.includes('\n')) fail(new Error(messages.startFailed));
    });

    stream.on('error', (error: unknown) => {
      fail(error instanceof Error ? error : new Error(String(error)));
    });
  });
}
