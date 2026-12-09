import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** hr-HR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Preglednik nije spreman ili je veza prekinuta',
  close_browser_timeout: '[Patchright] Isteklo je vrijeme pri zatvaranju preglednika',
  close_browser_failed:
    '[Patchright] Zatvaranje nije uspjelo, prisilno gašenje: {{message}}',
  force_kill_browser: '[Patchright] Proces Chromium prisilno je završen, pid={{pid}}',
  force_kill_failed: '[Patchright] Prisilno gašenje nije uspjelo: {{message}}',
  close_context_timeout: '[Patchright] Isteklo je vrijeme pri zatvaranju Contexta',
  close_context_failed: '[Patchright] Context nije moguće zatvoriti: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb nije moguće pokrenuti',
  xvfb_missing_command: '[Patchright] {{command}} nije pronađen. Instalirajte xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent mora biti cijeli broj >= 1',
  session_unknown: '[Patchright] nepoznata ili već zatvorena sesija',
  session_ended: '[Patchright] sesija je zatvorena',
});
