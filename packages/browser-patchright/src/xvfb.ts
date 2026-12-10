import { spawn } from 'node:child_process';
import {
  startVirtualDisplay as startVirtualDisplayCore,
  stopVirtualDisplay,
  type SpawnFn,
  type VirtualDisplay,
} from '@aomex-contrib/browser-common';
import { i18n } from './i18n';

export type { SpawnFn, VirtualDisplay };
export { stopVirtualDisplay };

/**
 * 为本进程单独拉起一份 Xvfb。
 * `-displayfd 3` 由 Xvfb 原子挑选空闲显示号，避免多个进程抢同一个号。
 * 关闭只在 Service `onDestroy` 最后调用 {@link stopVirtualDisplay}，不监听进程退出。
 *
 * 屏幕必须是真实分辨率。Chrome 会把 Xvfb 的尺寸报给页面。
 */
export function startVirtualDisplay(
  size: { width: number; height: number },
  spawnImpl: SpawnFn = spawn,
): Promise<VirtualDisplay> {
  return startVirtualDisplayCore({
    args: [
      '-displayfd',
      '3',
      '-screen',
      '0',
      `${size.width}x${size.height}x24`,
      '-nolisten',
      'tcp',
    ],
    spawnImpl,
    messages: {
      startFailed: i18n.t('xvfb_start_failed'),
      missingCommand: (command) => i18n.t('xvfb_missing_command', { command }),
    },
  });
}
