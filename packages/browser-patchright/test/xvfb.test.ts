import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import type { ChildProcess } from 'node:child_process';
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
  vi.useRealTimers();
  vi.restoreAllMocks();
  unlinkSync.mockClear();
  readdirSync.mockReset();
  readdirSync.mockImplementation(() => []);
  readFileSync.mockReset();
});

test('独占启动 Xvfb，显示号来自 -displayfd', async () => {
  let captured: { command: string; args: readonly string[] } | undefined;
  const { proc, pipe } = fakeProcess();
  const spawnImpl: SpawnFn = (command, args) => {
    captured = { command, args };
    queueMicrotask(() => pipe.push('12\n'));
    return proc;
  };

  const display = await startVirtualDisplay({ width: 800, height: 600 }, spawnImpl);

  expect(display.display).toBe(':12');
  expect(captured).toEqual({
    command: 'Xvfb',
    args: ['-displayfd', '3', '-screen', '0', '800x600x24', '-nolisten', 'tcp'],
  });
});

test('找不到 Xvfb 时提示安装', async () => {
  const { proc, kill } = fakeProcess();
  const spawnImpl: SpawnFn = () => {
    queueMicrotask(() => {
      const error = Object.assign(new Error('spawn Xvfb ENOENT'), { code: 'ENOENT' });
      proc.emit('error', error);
    });
    return proc;
  };

  await expect(
    startVirtualDisplay({ width: 1920, height: 1080 }, spawnImpl),
  ).rejects.toThrow(i18n.t('xvfb_missing_command', { command: 'Xvfb' }));
  expect(kill).toHaveBeenCalledWith('SIGKILL');
});

test('没写回显示号就结束时启动失败', async () => {
  const { proc, pipe } = fakeProcess();
  const spawnImpl: SpawnFn = () => {
    queueMicrotask(() => pipe.push(null));
    return proc;
  };

  await expect(
    startVirtualDisplay({ width: 1920, height: 1080 }, spawnImpl),
  ).rejects.toThrow(i18n.t('xvfb_start_failed'));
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

  await expect(
    startVirtualDisplay({ width: 1920, height: 1080 }, spawnImpl),
  ).rejects.toThrow(i18n.t('xvfb_start_failed'));
  expect(kill).toHaveBeenCalledWith('SIGKILL');
  expect(unlinkSync).toHaveBeenCalledWith('/tmp/.X9-lock');
  expect(unlinkSync).toHaveBeenCalledWith('/tmp/.X11-unix/X9');
});

test('迟迟不回报显示号则失败', async () => {
  vi.useFakeTimers();
  const { proc } = fakeProcess();
  const pending = startVirtualDisplay({ width: 1920, height: 1080 }, () => proc);
  const assertion = expect(pending).rejects.toThrow(i18n.t('xvfb_start_failed'));
  await vi.advanceTimersByTimeAsync(30_000);
  await assertion;
});

test('停止时强杀并清掉这一份的锁和套接字', () => {
  unlinkSync.mockClear();
  const { proc, kill } = fakeProcess();

  stopVirtualDisplay({ proc, display: ':12' });

  expect(kill).toHaveBeenCalledWith('SIGKILL');
  expect(unlinkSync).toHaveBeenCalledWith('/tmp/.X12-lock');
  expect(unlinkSync).toHaveBeenCalledWith('/tmp/.X11-unix/X12');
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
