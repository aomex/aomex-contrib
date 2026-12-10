import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ro-RO */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browserul nu este pregătit sau conexiunea s-a întrerupt',
  close_browser_timeout: '[Camoufox] Timpul a expirat la închiderea browserului',
  close_browser_failed: '[Camoufox] Închiderea a eșuat, oprire forțată: {{message}}',
  force_kill_browser: '[Camoufox] Procesul Firefox a fost oprit forțat, pid={{pid}}',
  force_kill_failed: '[Camoufox] Oprirea forțată a eșuat: {{message}}',
  close_context_timeout: '[Camoufox] Timpul a expirat la închiderea Context',
  close_context_failed: '[Camoufox] Închiderea Context a eșuat: {{message}}',
  xvfb_start_failed: '[Camoufox] Pornirea Xvfb a eșuat',
  xvfb_missing_command: '[Camoufox] {{command}} nu a fost găsit. Instalați xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent trebuie să fie un număr întreg >= 1',
  session_unknown: '[Camoufox] sesiune necunoscută sau deja închisă',
  session_ended: '[Camoufox] sesiunea a fost închisă',
});
