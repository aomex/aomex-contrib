import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** nl-NL */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browser is niet gereed of de verbinding is verbroken',
  close_browser_timeout: '[Camoufox] Time-out bij het sluiten van de browser',
  close_browser_failed: '[Camoufox] Sluiten mislukt, geforceerd stoppen: {{message}}',
  force_kill_browser: '[Camoufox] Firefox-proces geforceerd gestopt, pid={{pid}}',
  force_kill_failed: '[Camoufox] Geforceerd stoppen mislukt: {{message}}',
  close_context_timeout: '[Camoufox] Time-out bij het sluiten van Context',
  close_context_failed: '[Camoufox] Context sluiten mislukt: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb starten mislukt',
  xvfb_missing_command: '[Camoufox] {{command}} niet gevonden. Installeer xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent moet een geheel getal >= 1 zijn',
  session_unknown: '[Camoufox] onbekende of al gesloten sessie',
  session_ended: '[Camoufox] de sessie is gesloten',
});
