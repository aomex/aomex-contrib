import { createHook } from 'node:async_hooks';
import { join, relative } from 'node:path';
import process from 'node:process';
import { setTimeout } from 'node:timers';
import { fileURLToPath } from 'node:url';
import { styleText } from 'node:util';

const IGNORED = new Set([
  'TIMERWRAP',
  'PROMISE',
  'PerformanceObserver',
  'RANDOMBYTESREQUEST',
]);

type Frame = {
  name?: string;
  file: string;
  line: number;
  column: number;
};

type Tracked = {
  asyncId: number;
  type: string;
  resourceRef: WeakRef<object>;
  frames: Frame[];
};

export type RegisterWhyRunningOptions = {
  /**
   * 关停意图出现后延迟多少毫秒再 dump。
   * 触发源：SIGINT / SIGTERM，或进程事件 `aomex:exit`（只调度一次）。
   * 也可通过环境变量 `WHY_RUNNING_DELAY` 设置；显式传入时优先于环境变量。
   * 默认值：`5000`
   */
  delay?: number;
  /**
   * 是否打印 `node_modules` 中的栈帧。
   * 默认值：`false`
   */
  nodeModules?: boolean;
};

const parseEnvDelay = (value: string | undefined): number | undefined => {
  if (value == null || value === '') return undefined;
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) return undefined;
  return n;
};

const warn = (message = '') => {
  console.error(message ? styleText('yellow', message) : '');
};

const captureStackString = () => {
  const err: { stack?: string } = {};
  Error.captureStackTrace(err, captureStackString);
  return String(err.stack || '');
};

const parseFrames = (stack: string): Frame[] => {
  const frames: Frame[] = [];
  for (const line of stack.split('\n').slice(1)) {
    const withName = line.match(/^ {4}at (.+?) \((.+):(\d+):(\d+)\)$/);
    const bare = line.match(/^ {4}at (.+):(\d+):(\d+)$/);
    let name: string | undefined;
    let file: string | undefined;
    let lineNo: string | undefined;
    let column: string | undefined;
    if (withName) {
      name = withName[1];
      file = withName[2];
      lineNo = withName[3];
      column = withName[4];
    } else if (bare) {
      file = bare[1];
      lineNo = bare[2];
      column = bare[3];
    } else {
      continue;
    }
    if (!file || !lineNo || !column) continue;
    if (file.startsWith('node:')) continue;
    if (file.startsWith('file://')) file = fileURLToPath(file);
    frames.push({
      ...(name ? { name } : {}),
      file,
      line: Number(lineNo),
      column: Number(column),
    });
  }
  return frames;
};

const isPackageFrame = (file: string) =>
  file.includes(join('@aomex-contrib', 'why-running')) ||
  file.includes(join('why-running', 'src')) ||
  file.includes(join('why-running', 'dist'));

const formatFrame = (f: Frame): string => {
  const filePath = relative(process.cwd(), f.file) || f.file;
  const loc = `${filePath}:${f.line}:${f.column}`;
  return f.name ? `at ${f.name} (${loc})` : `at ${loc}`;
};

type LooseResource = {
  hasRef?: () => boolean;
  constructor?: { name?: string };
  _idleTimeout?: number;
  _repeat?: number | null;
  _destroyed?: boolean;
  fd?: number;
  path?: string;
  bytesRead?: number;
  bytesWritten?: number;
  remoteAddress?: string;
  remotePort?: number;
  localAddress?: string;
  localPort?: number;
  listening?: boolean;
};

const describeResource = (type: string, resource: LooseResource): string[] => {
  const hints: string[] = [];
  const ctor = resource.constructor?.name;
  if (ctor && ctor !== 'Object') hints.push(`class ${ctor}`);

  if (typeof resource._idleTimeout === 'number' && resource._idleTimeout >= 0) {
    hints.push(`timeout ${resource._idleTimeout}ms`);
  }
  if (resource._repeat != null) hints.push(`repeat ${resource._repeat}ms`);

  if (typeof resource.fd === 'number' && resource.fd >= 0) {
    hints.push(`fd ${resource.fd}`);
  }
  if (typeof resource.path === 'string' && resource.path) {
    hints.push(`path ${resource.path}`);
  }
  if (typeof resource.remoteAddress === 'string') {
    const port = typeof resource.remotePort === 'number' ? `:${resource.remotePort}` : '';
    hints.push(`remote ${resource.remoteAddress}${port}`);
  }
  if (typeof resource.localAddress === 'string') {
    const port = typeof resource.localPort === 'number' ? `:${resource.localPort}` : '';
    hints.push(`local ${resource.localAddress}${port}`);
  }
  if (resource.listening === true) hints.push('listening');
  if (resource._destroyed === true) hints.push('destroyed');
  if (typeof resource.bytesRead === 'number' && resource.bytesRead > 0) {
    hints.push(`read ${resource.bytesRead}B`);
  }
  if (typeof resource.bytesWritten === 'number' && resource.bytesWritten > 0) {
    hints.push(`written ${resource.bytesWritten}B`);
  }

  if (hints.length === 0 && type) return [];
  return hints;
};

let registered = false;

/**
 * 注册：关停意图出现后若进程仍未退出，打印仍保持运行的 async handle 与调用栈。
 * 触发：SIGINT / SIGTERM，以及进程事件 `aomex:exit`。重复调用无效。
 */
export const registerWhyRunning = (options: RegisterWhyRunningOptions = {}): void => {
  if (registered) return;
  registered = true;

  const delay = options.delay ?? parseEnvDelay(process.env['WHY_RUNNING_DELAY']) ?? 5_000;
  const includeNodeModules = options.nodeModules ?? false;
  const resources = new Map<number, Tracked>();

  createHook({
    init(asyncId, type, _trigger, resource) {
      if (IGNORED.has(type)) return;
      resources.set(asyncId, {
        asyncId,
        type,
        resourceRef: new WeakRef(resource as object),
        frames: parseFrames(captureStackString()),
      });
    },
    destroy(asyncId) {
      resources.delete(asyncId);
    },
  }).enable();

  const dump = () => {
    const active = [...resources.values()].flatMap((tracked) => {
      const resource = tracked.resourceRef.deref() as LooseResource | undefined;
      if (!resource) return [];
      if (!(resource.hasRef?.() ?? true)) return [];
      return [{ ...tracked, resource }];
    });

    warn(`There are ${active.length} handle(s) keeping the process running.`);
    if (active.length === 0) {
      warn();
      return;
    }

    for (const { asyncId, type, frames, resource } of active) {
      warn();
      warn(`# ${type} (asyncId=${asyncId})`);
      for (const hint of describeResource(type, resource)) {
        warn(`  ${hint}`);
      }
      const useful = frames.filter((f) => {
        if (isPackageFrame(f.file)) return false;
        if (!includeNodeModules && f.file.includes(join('node_modules'))) {
          return false;
        }
        return true;
      });
      if (!useful[0]) continue;
      for (const f of useful.slice(0, 8)) {
        warn(`  ${formatFrame(f)}`);
      }
    }
    warn();
  };

  let scheduled = false;
  const onSignal = () => {
    if (scheduled) return;
    scheduled = true;
    setTimeout(dump, delay).unref();
  };
  process.once('SIGINT', onSignal);
  process.once('SIGTERM', onSignal);
  process.once('aomex:exit', onSignal);
};
