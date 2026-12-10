import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** sk-SK */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Camoufox] Prehliadač nie je pripravený alebo spojenie bolo prerušené',
  close_browser_timeout: '[Camoufox] Vypršal čas pri zatváraní prehliadača',
  close_browser_failed:
    '[Camoufox] Zatvorenie zlyhalo, nasleduje vynútené ukončenie: {{message}}',
  force_kill_browser: '[Camoufox] Proces Firefox bol vynútene ukončený, pid={{pid}}',
  force_kill_failed: '[Camoufox] Vynútené ukončenie zlyhalo: {{message}}',
  close_context_timeout: '[Camoufox] Vypršal čas pri zatváraní Context',
  close_context_failed: '[Camoufox] Context sa nepodarilo zatvoriť: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb sa nepodarilo spustiť',
  xvfb_missing_command: '[Camoufox] {{command}} sa nenašiel. Nainštalujte xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent musí byť celé číslo >= 1',
  session_unknown: '[Camoufox] neznáma alebo už zatvorená relácia',
  session_ended: '[Camoufox] relácia je zatvorená',
});
