import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** lv-LV */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Pārlūks nav gatavs vai savienojums ir pārtraukts',
  close_browser_timeout: '[Camoufox] Pārlūka aizvēršanai beidzās laiks',
  close_browser_failed:
    '[Camoufox] Aizvēršana neizdevās, piespiedu apturēšana: {{message}}',
  force_kill_browser: '[Camoufox] Firefox process piespiedu kārtā apturēts, pid={{pid}}',
  force_kill_failed: '[Camoufox] Piespiedu apturēšana neizdevās: {{message}}',
  close_context_timeout: '[Camoufox] Context aizvēršanai beidzās laiks',
  close_context_failed: '[Camoufox] Context neizdevās aizvērt: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb neizdevās startēt',
  xvfb_missing_command: '[Camoufox] {{command}} nav atrasts. Instalējiet xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent jābūt veselam skaitlim >= 1',
  session_unknown: '[Camoufox] nezināma vai jau aizvērta sesija',
  session_ended: '[Camoufox] sesija ir aizvērta',
});
