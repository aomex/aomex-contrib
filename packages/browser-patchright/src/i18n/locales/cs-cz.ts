import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** cs-CZ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Prohlížeč není připraven nebo bylo spojení přerušeno',
  close_browser_timeout: '[Patchright] Vypršel čas při zavírání prohlížeče',
  close_browser_failed:
    '[Patchright] Zavření selhalo, následuje vynucené ukončení: {{message}}',
  force_kill_browser: '[Patchright] Proces Chromium byl vynuceně ukončen, pid={{pid}}',
  force_kill_failed: '[Patchright] Vynucené ukončení selhalo: {{message}}',
  close_context_timeout: '[Patchright] Vypršel čas při zavírání Context',
  close_context_failed: '[Patchright] Context se nepodařilo zavřít: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb se nepodařilo spustit',
  xvfb_missing_command: '[Patchright] {{command}} nebyl nalezen. Nainstalujte xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent musí být celé číslo >= 1',
  session_unknown: '[Patchright] neznámá nebo již uzavřená relace',
  session_ended: '[Patchright] relace je uzavřená',
});
