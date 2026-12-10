import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** da-DK */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browseren er ikke klar eller forbindelsen er afbrudt',
  close_browser_timeout: '[Camoufox] Timeout under lukning af browseren',
  close_browser_failed:
    '[Camoufox] Lukning mislykkedes, gennemtvinger afslutning: {{message}}',
  force_kill_browser: '[Camoufox] Firefox-processen blev tvangsafsluttet, pid={{pid}}',
  force_kill_failed: '[Camoufox] Tvangsafslutning mislykkedes: {{message}}',
  close_context_timeout: '[Camoufox] Timeout under lukning af Context',
  close_context_failed: '[Camoufox] Context kunne ikke lukkes: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb kunne ikke startes',
  xvfb_missing_command: '[Camoufox] {{command}} blev ikke fundet. Installer xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent skal være et heltal >= 1',
  session_unknown: '[Camoufox] ukendt eller allerede lukket session',
  session_ended: '[Camoufox] sessionen er lukket',
});
