import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

export const en = I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browser is not ready or has disconnected',
  close_browser_timeout: '[Camoufox] Timed out while closing browser',
  close_browser_failed: '[Camoufox] Failed to close browser, force-killing: {{message}}',
  force_kill_browser: '[Camoufox] Force-killed Firefox process pid={{pid}}',
  force_kill_failed: '[Camoufox] Force-kill failed: {{message}}',
  close_context_timeout: '[Camoufox] Timed out while closing context',
  close_context_failed: '[Camoufox] Failed to close context: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb failed to start',
  xvfb_missing_command: '[Camoufox] {{command}} not found; install xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent must be an integer >= 1',
  session_unknown: '[Camoufox] unknown or already closed session',
  session_ended: '[Camoufox] session has been closed',
});
