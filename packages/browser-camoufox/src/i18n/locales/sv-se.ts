import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** sv-SE */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Webbläsaren är inte redo eller anslutningen bröts',
  close_browser_timeout: '[Camoufox] Tidsgränsen överskreds när webbläsaren stängdes',
  close_browser_failed: '[Camoufox] Stängning misslyckades, tvingar avslut: {{message}}',
  force_kill_browser: '[Camoufox] Firefox-processen tvångsavslutades, pid={{pid}}',
  force_kill_failed: '[Camoufox] Tvångsavslut misslyckades: {{message}}',
  close_context_timeout: '[Camoufox] Tidsgränsen överskreds när Context stängdes',
  close_context_failed: '[Camoufox] Context kunde inte stängas: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb kunde inte startas',
  xvfb_missing_command: '[Camoufox] {{command}} hittades inte. Installera xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent måste vara ett heltal >= 1',
  session_unknown: '[Camoufox] okänd eller redan stängd session',
  session_ended: '[Camoufox] sessionen har stängts',
});
