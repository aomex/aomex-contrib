import { spawn } from 'node:child_process';
import { VirtualDisplay as CamoufoxVirtualDisplay } from 'camoufox';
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
  return startVirtualDisplayCore({
    args,
    env,
    spawnImpl,
    messages: {
      startFailed: i18n.t('xvfb_start_failed'),
      missingCommand: (command) => i18n.t('xvfb_missing_command', { command }),
    },
  });
}
