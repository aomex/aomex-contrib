import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** cs-CZ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Prohlížeč není připraven nebo bylo spojení přerušeno',
  close_browser_timeout: '[Camoufox] Vypršel čas při zavírání prohlížeče',
  close_browser_failed:
    '[Camoufox] Zavření selhalo, následuje vynucené ukončení: {{message}}',
  force_kill_browser: '[Camoufox] Proces Firefox byl vynuceně ukončen, pid={{pid}}',
  force_kill_failed: '[Camoufox] Vynucené ukončení selhalo: {{message}}',
  close_context_timeout: '[Camoufox] Vypršel čas při zavírání Context',
  close_context_failed: '[Camoufox] Context se nepodařilo zavřít: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb se nepodařilo spustit',
  xvfb_missing_command: '[Camoufox] {{command}} nebyl nalezen. Nainstalujte xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent musí být celé číslo >= 1',
  session_unknown: '[Camoufox] neznámá nebo již uzavřená relace',
  session_ended: '[Camoufox] relace je uzavřená',
});
