import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { expect, test } from 'vitest';

const runner = join(import.meta.dirname, 'fixtures', 'run.mjs');
const fixture = join(import.meta.dirname, 'fixtures', 'hold-open.ts');

type RunResult = {
  stdout: string;
  stderr: string;
};

const runFixture = async (options: {
  env?: Record<string, string | undefined>;
  importRegister?: boolean;
  /** 写入子进程 stdin 的一行命令。默认值：`SIGTERM` */
  command?: 'SIGINT' | 'SIGTERM' | 'aomex:exit';
  /** @deprecated 使用 `command` */
  signal?: 'SIGINT' | 'SIGTERM';
  /** 发命令后等待多久再读输出并强杀。默认值：`250` */
  afterSignalMs?: number;
}): Promise<RunResult> => {
  const child = spawn(process.execPath, [runner, fixture], {
    cwd: join(import.meta.dirname, '../../..'),
    env: {
      ...process.env,
      WHY_DELAY: '80',
      ...(options.importRegister ? { WHY_IMPORT_REGISTER: '1' } : {}),
      ...options.env,
    },
    stdio: ['pipe', 'pipe', 'pipe'],
    windowsHide: true,
  });

  let stdout = '';
  let stderr = '';
  child.stdout!.setEncoding('utf8');
  child.stderr!.setEncoding('utf8');
  child.stdout!.on('data', (chunk: string) => {
    stdout += chunk;
  });
  child.stderr!.on('data', (chunk: string) => {
    stderr += chunk;
  });

  const readyDeadline = Date.now() + 5_000;
  while (!stdout.includes('ready') && Date.now() < readyDeadline) {
    await delay(10);
  }
  expect(stdout, '子进程应打印 ready').toContain('ready');

  child.stdin!.write(`${options.command ?? options.signal ?? 'SIGTERM'}\n`);
  await delay(options.afterSignalMs ?? 250);

  if (child.exitCode == null && child.signalCode == null) {
    child.kill('SIGKILL');
  }
  await once(child, 'exit');

  return { stdout, stderr };
};

test('SIGTERM 后 dump 仍存活的 Timeout 与调用栈', async () => {
  const { stderr } = await runFixture({ signal: 'SIGTERM' });

  expect(stderr).toMatch(/There are [1-9]\d* handle\(s\) keeping the process running/);
  expect(stderr).toMatch(/# Timeout \(asyncId=\d+\)/);
  expect(stderr).toMatch(/timeout 60000ms/);
  expect(stderr).toMatch(/hold-open\.ts/);
});

test('SIGINT 同样触发 dump', async () => {
  const { stderr } = await runFixture({ signal: 'SIGINT' });

  expect(stderr).toMatch(/There are [1-9]\d* handle\(s\) keeping the process running/);
  expect(stderr).toMatch(/# Timeout \(asyncId=\d+\)/);
});

test('delay 未到时不 dump', async () => {
  const { stderr } = await runFixture({
    env: { WHY_DELAY: '800' },
    afterSignalMs: 100,
  });

  expect(stderr).not.toMatch(/keeping the process running/);
});

test('listening server 会出现在 dump 中', async () => {
  const { stderr } = await runFixture({
    env: { WHY_MODE: 'server' },
  });

  expect(stderr).toMatch(/There are [1-9]\d* handle\(s\) keeping the process running/);
  expect(stderr).toMatch(/# TCPSERVERWRAP \(asyncId=\d+\)/);
  expect(stderr).toMatch(/class TCP/);
});

test('重复 registerWhyRunning 仍只按首次配置 dump 一次', async () => {
  const { stderr } = await runFixture({
    env: {
      WHY_DOUBLE: '1',
      WHY_DELAY: '60',
    },
    afterSignalMs: 200,
  });

  const hits =
    stderr.match(/There are \d+ handle\(s\) keeping the process running/g) ?? [];
  expect(hits).toHaveLength(1);
});

test('经 register 入口注入后可通过 WHY_RUNNING_DELAY 设置 delay', async () => {
  const { stderr } = await runFixture({
    importRegister: true,
    env: {
      WHY_SELF_REGISTER: '0',
      WHY_RUNNING_DELAY: '80',
    },
    afterSignalMs: 250,
  });

  expect(stderr).not.toMatch(/Error|ERR_/);
  expect(stderr).toMatch(/There are [1-9]\d* handle\(s\) keeping the process running/);
  expect(stderr).toMatch(/# Timeout \(asyncId=\d+\)/);
});

test('WHY_RUNNING_DELAY 未到时不 dump（register 注入）', async () => {
  const { stderr } = await runFixture({
    importRegister: true,
    env: {
      WHY_SELF_REGISTER: '0',
      WHY_RUNNING_DELAY: '800',
    },
    afterSignalMs: 100,
  });

  expect(stderr).not.toMatch(/keeping the process running/);
});

test('进程事件 aomex:exit 后 dump', async () => {
  const { stderr } = await runFixture({ command: 'aomex:exit' });

  expect(stderr).toMatch(/There are [1-9]\d* handle\(s\) keeping the process running/);
  expect(stderr).toMatch(/# Timeout \(asyncId=\d+\)/);
  expect(stderr).toMatch(/hold-open\.ts/);
});
