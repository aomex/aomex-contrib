import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** lv-LV */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Pārlūks nav gatavs vai savienojums ir pārtraukts',
  close_browser_timeout: '[Patchright] Pārlūka aizvēršanai beidzās laiks',
  close_browser_failed:
    '[Patchright] Aizvēršana neizdevās, piespiedu apturēšana: {{message}}',
  force_kill_browser:
    '[Patchright] Chromium process piespiedu kārtā apturēts, pid={{pid}}',
  force_kill_failed: '[Patchright] Piespiedu apturēšana neizdevās: {{message}}',
  close_context_timeout: '[Patchright] Context aizvēršanai beidzās laiks',
  close_context_failed: '[Patchright] Context neizdevās aizvērt: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb neizdevās startēt',
  xvfb_missing_command: '[Patchright] {{command}} nav atrasts. Instalējiet xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent jābūt veselam skaitlim >= 1',
  session_unknown: '[Patchright] nezināma vai jau aizvērta sesija',
  session_ended: '[Patchright] sesija ir aizvērta',
});
