import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ro-RO */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Patchright] Browserul nu este pregătit sau conexiunea s-a întrerupt',
  close_browser_timeout: '[Patchright] Timpul a expirat la închiderea browserului',
  close_browser_failed: '[Patchright] Închiderea a eșuat, oprire forțată: {{message}}',
  force_kill_browser: '[Patchright] Procesul Chromium a fost oprit forțat, pid={{pid}}',
  force_kill_failed: '[Patchright] Oprirea forțată a eșuat: {{message}}',
  close_context_timeout: '[Patchright] Timpul a expirat la închiderea Context',
  close_context_failed: '[Patchright] Închiderea Context a eșuat: {{message}}',
  xvfb_start_failed: '[Patchright] Pornirea Xvfb a eșuat',
  xvfb_missing_command: '[Patchright] {{command}} nu a fost găsit. Instalați xvfb',
  max_concurrent_invalid:
    '[Patchright] maxConcurrent trebuie să fie un număr întreg >= 1',
  session_unknown: '[Patchright] sesiune necunoscută sau deja închisă',
  session_ended: '[Patchright] sesiunea a fost închisă',
});
