import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import type { ChildProcess } from 'node:child_process';
import { VirtualDisplay as CamoufoxVirtualDisplay } from 'camoufox';
import { afterEach, expect, test, vi } from 'vitest';
import { i18n } from '../src/i18n';
import { startVirtualDisplay, stopVirtualDisplay, type SpawnFn } from '../src/xvfb';

const { unlinkSync, readdirSync, readFileSync } = vi.hoisted(() => ({
  unlinkSync: vi.fn(),
  readdirSync: vi.fn((): string[] => []),
  readFileSync: vi.fn(),
}));

vi.mock('node:fs', () => ({ unlinkSync, readdirSync, readFileSync }));

afterEach(() => {
  vi.restoreAllMocks();
  unlinkSync.mockClear();
  readdirSync.mockReset();
  readdirSync.mockImplementation(() => []);
  readFileSync.mockReset();
});

test('直接启动 Xvfb，不经过 setpriv', async () => {
  let captured:
    { command: string; args: readonly string[]; env?: NodeJS.ProcessEnv } | undefined;
  const { proc, pipe } = fakeProcess();
  const spawnImpl: SpawnFn = (command, args, options) => {
    captured = { command, args, env: options.env };
    queueMicrotask(() => pipe.push('7\n'));
    return proc;
  };

  const display = await startVirtualDisplay(spawnImpl);

  expect(display.display).toBe(':7');
  expect(captured?.command).toBe('Xvfb');
  expect(captured?.args).toEqual([
    '-displayfd',
    '3',
    ...new CamoufoxVirtualDisplay().xvfbArgs,
  ]);
  expect(captured?.args).not.toContain('setpriv');
  expect(captured?.env?.['LIBGL_ALWAYS_SOFTWARE']).toBe('1');
  expect(captured?.env?.['__GLX_VENDOR_LIBRARY_NAME']).toBe('mesa');
});

test('找不到 Xvfb 时提示安装', async () => {
  const { proc, kill } = fakeProcess();
  const spawnImpl: SpawnFn = () => {
    queueMicrotask(() => {
      proc.emit(
        'error',
        Object.assign(new Error('spawn Xvfb ENOENT'), { code: 'ENOENT' }),
      );
    });
    return proc;
  };

  await expect(startVirtualDisplay(spawnImpl)).rejects.toThrow(
    i18n.t('xvfb_missing_command', { command: 'Xvfb' }),
  );
  expect(kill).toHaveBeenCalledWith('SIGKILL');
});

test('没写回显示号时按锁文件里的 pid 清掉占用', async () => {
  const { proc, pipe, kill } = fakeProcess(4321);
  readdirSync.mockReturnValue(['.X9-lock', 'other']);
  readFileSync.mockImplementation((path: Parameters<typeof readFileSync>[0]) => {
    if (path === '/tmp/.X9-lock') return '      4321\n';
    throw new Error('missing');
  });
  const spawnImpl: SpawnFn = () => {
    queueMicrotask(() => pipe.push(null));
    return proc;
  };

  await expect(startVirtualDisplay(spawnImpl)).rejects.toThrow(
    i18n.t('xvfb_start_failed'),
  );
  expect(kill).toHaveBeenCalledWith('SIGKILL');
  expect(unlinkSync).toHaveBeenCalledWith('/tmp/.X9-lock');
  expect(unlinkSync).toHaveBeenCalledWith('/tmp/.X11-unix/X9');
});

test('停止时强杀并清掉这一份的锁和套接字', () => {
  unlinkSync.mockClear();
  const { proc, kill } = fakeProcess();

  stopVirtualDisplay({ proc, display: ':7' });

  expect(kill).toHaveBeenCalledWith('SIGKILL');
  expect(unlinkSync).toHaveBeenCalledWith('/tmp/.X7-lock');
  expect(unlinkSync).toHaveBeenCalledWith('/tmp/.X11-unix/X7');
});

function fakeProcess(pid?: number): {
  proc: ChildProcess;
  pipe: Readable;
  kill: ReturnType<typeof vi.fn>;
} {
  const pipe = new Readable({ read() {} });
  const proc = Object.assign(new EventEmitter(), {
    pid,
    stdio: [null, null, null, pipe, null],
    exitCode: null as number | null,
    signalCode: null as NodeJS.Signals | null,
    unref() {
      return this;
    },
  }) as unknown as ChildProcess;
  const kill = vi.fn((signal?: NodeJS.Signals) => {
    Object.assign(proc, { signalCode: signal ?? null });
    return true;
  });
  proc.kill = kill;
  return { proc, pipe, kill };
}
