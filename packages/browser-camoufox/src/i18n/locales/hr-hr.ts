import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** hr-HR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Preglednik nije spreman ili je veza prekinuta',
  close_browser_timeout: '[Camoufox] Isteklo je vrijeme pri zatvaranju preglednika',
  close_browser_failed:
    '[Camoufox] Zatvaranje nije uspjelo, prisilno gašenje: {{message}}',
  force_kill_browser: '[Camoufox] Proces Firefox prisilno je završen, pid={{pid}}',
  force_kill_failed: '[Camoufox] Prisilno gašenje nije uspjelo: {{message}}',
  close_context_timeout: '[Camoufox] Isteklo je vrijeme pri zatvaranju Contexta',
  close_context_failed: '[Camoufox] Context nije moguće zatvoriti: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb nije moguće pokrenuti',
  xvfb_missing_command: '[Camoufox] {{command}} nije pronađen. Instalirajte xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent mora biti cijeli broj >= 1',
  session_unknown: '[Camoufox] nepoznata ili već zatvorena sesija',
  session_ended: '[Camoufox] sesija je zatvorena',
});
