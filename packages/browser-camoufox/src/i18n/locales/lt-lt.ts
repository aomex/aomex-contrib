import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** lt-LT */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Naršyklė neparuošta arba ryšys nutrūko',
  close_browser_timeout: '[Camoufox] Baigėsi laikas uždarant naršyklę',
  close_browser_failed:
    '[Camoufox] Uždaryti nepavyko, priverstinai stabdoma: {{message}}',
  force_kill_browser: '[Camoufox] Firefox procesas priverstinai sustabdytas, pid={{pid}}',
  force_kill_failed: '[Camoufox] Priverstinis stabdymas nepavyko: {{message}}',
  close_context_timeout: '[Camoufox] Baigėsi laikas uždarant Context',
  close_context_failed: '[Camoufox] Context uždaryti nepavyko: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb paleisti nepavyko',
  xvfb_missing_command: '[Camoufox] {{command}} nerastas. Įdiekite xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent turi būti sveikasis skaičius >= 1',
  session_unknown: '[Camoufox] nežinoma arba jau uždaryta sesija',
  session_ended: '[Camoufox] sesija uždaryta',
});
