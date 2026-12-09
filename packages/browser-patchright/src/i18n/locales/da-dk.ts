import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** da-DK */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browseren er ikke klar eller forbindelsen er afbrudt',
  close_browser_timeout: '[Patchright] Timeout under lukning af browseren',
  close_browser_failed:
    '[Patchright] Lukning mislykkedes, gennemtvinger afslutning: {{message}}',
  force_kill_browser: '[Patchright] Chromium-processen blev tvangsafsluttet, pid={{pid}}',
  force_kill_failed: '[Patchright] Tvangsafslutning mislykkedes: {{message}}',
  close_context_timeout: '[Patchright] Timeout under lukning af Context',
  close_context_failed: '[Patchright] Context kunne ikke lukkes: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb kunne ikke startes',
  xvfb_missing_command: '[Patchright] {{command}} blev ikke fundet. Installer xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent skal være et heltal >= 1',
  session_unknown: '[Patchright] ukendt eller allerede lukket session',
  session_ended: '[Patchright] sessionen er lukket',
});
