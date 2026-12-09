import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** nl-NL */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browser is niet gereed of de verbinding is verbroken',
  close_browser_timeout: '[Patchright] Time-out bij het sluiten van de browser',
  close_browser_failed: '[Patchright] Sluiten mislukt, geforceerd stoppen: {{message}}',
  force_kill_browser: '[Patchright] Chromium-proces geforceerd gestopt, pid={{pid}}',
  force_kill_failed: '[Patchright] Geforceerd stoppen mislukt: {{message}}',
  close_context_timeout: '[Patchright] Time-out bij het sluiten van Context',
  close_context_failed: '[Patchright] Context sluiten mislukt: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb starten mislukt',
  xvfb_missing_command: '[Patchright] {{command}} niet gevonden. Installeer xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent moet een geheel getal >= 1 zijn',
  session_unknown: '[Patchright] onbekende of al gesloten sessie',
  session_ended: '[Patchright] de sessie is gesloten',
});
