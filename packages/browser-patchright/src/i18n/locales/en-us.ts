import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

export const en = I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browser is not ready or has disconnected',
  close_browser_timeout: '[Patchright] Timed out while closing browser',
  close_browser_failed:
    '[Patchright] Failed to close browser, force-killing: {{message}}',
  force_kill_browser: '[Patchright] Force-killed Chromium process pid={{pid}}',
  force_kill_failed: '[Patchright] Force-kill failed: {{message}}',
  close_context_timeout: '[Patchright] Timed out while closing context',
  close_context_failed: '[Patchright] Failed to close context: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb failed to start',
  xvfb_missing_command: '[Patchright] {{command}} not found; install xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent must be an integer >= 1',
  session_unknown: '[Patchright] unknown or already closed session',
  session_ended: '[Patchright] session has been closed',
});
