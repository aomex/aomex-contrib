import type { ChildProcess } from 'node:child_process';
import process from 'node:process';

export const isChildAlive = (child: ChildProcess): boolean =>
  child.exitCode == null && child.signalCode == null;

export const waitChildExit = (child: ChildProcess): Promise<void> =>
  new Promise((resolve) =>
    isChildAlive(child) ? child.once('exit', () => resolve()) : resolve(),
  );

/** 强杀整组以清 tsx watch worker；优雅退出用 child.kill(SIGINT) */
export const killChildGroup = (child: ChildProcess, signal: NodeJS.Signals): void => {
  if (child.pid == null) return;
  if (process.platform !== 'win32') {
    try {
      process.kill(-child.pid, signal);
      return;
    } catch {}
  }
  child.kill(signal);
};

/** 等子进程退出；超时则对仍活着的进程组发 SIGKILL */
export const waitChildrenOrKill = async (
  children: ChildProcess[],
  timeoutMs: number,
): Promise<void> => {
  const waitExits = Promise.all(children.map(waitChildExit));
  let timer: NodeJS.Timeout | undefined;
  const timedOut = await Promise.race([
    waitExits.then(() => false),
    new Promise<boolean>((resolve) => {
      timer = setTimeout(() => resolve(true), timeoutMs);
    }),
  ]);
  if (timer) clearTimeout(timer);
  if (!timedOut) return;
  for (const child of children) {
    if (isChildAlive(child)) killChildGroup(child, 'SIGKILL');
  }
  await waitExits;
};
