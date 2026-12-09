import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** sk-SK */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Patchright] Prehliadač nie je pripravený alebo spojenie bolo prerušené',
  close_browser_timeout: '[Patchright] Vypršal čas pri zatváraní prehliadača',
  close_browser_failed:
    '[Patchright] Zatvorenie zlyhalo, nasleduje vynútené ukončenie: {{message}}',
  force_kill_browser: '[Patchright] Proces Chromium bol vynútene ukončený, pid={{pid}}',
  force_kill_failed: '[Patchright] Vynútené ukončenie zlyhalo: {{message}}',
  close_context_timeout: '[Patchright] Vypršal čas pri zatváraní Context',
  close_context_failed: '[Patchright] Context sa nepodarilo zatvoriť: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb sa nepodarilo spustiť',
  xvfb_missing_command: '[Patchright] {{command}} sa nenašiel. Nainštalujte xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent musí byť celé číslo >= 1',
  session_unknown: '[Patchright] neznáma alebo už zatvorená relácia',
  session_ended: '[Patchright] relácia je zatvorená',
});
