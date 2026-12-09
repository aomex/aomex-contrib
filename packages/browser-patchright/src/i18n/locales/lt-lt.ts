import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** lt-LT */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Naršyklė neparuošta arba ryšys nutrūko',
  close_browser_timeout: '[Patchright] Baigėsi laikas uždarant naršyklę',
  close_browser_failed:
    '[Patchright] Uždaryti nepavyko, priverstinai stabdoma: {{message}}',
  force_kill_browser:
    '[Patchright] Chromium procesas priverstinai sustabdytas, pid={{pid}}',
  force_kill_failed: '[Patchright] Priverstinis stabdymas nepavyko: {{message}}',
  close_context_timeout: '[Patchright] Baigėsi laikas uždarant Context',
  close_context_failed: '[Patchright] Context uždaryti nepavyko: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb paleisti nepavyko',
  xvfb_missing_command: '[Patchright] {{command}} nerastas. Įdiekite xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent turi būti sveikasis skaičius >= 1',
  session_unknown: '[Patchright] nežinoma arba jau uždaryta sesija',
  session_ended: '[Patchright] sesija uždaryta',
});
