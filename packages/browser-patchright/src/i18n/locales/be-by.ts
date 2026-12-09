import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** be-BY */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browser не гатовы або злучэнне разарвана',
  close_browser_timeout: '[Patchright] Перавышаны час закрыцця браўзера',
  close_browser_failed:
    '[Patchright] Не ўдалося закрыць, прымусовае завяршэнне: {{message}}',
  force_kill_browser: '[Patchright] Працэс Chromium прымусова завяршоны, pid={{pid}}',
  force_kill_failed: '[Patchright] Не ўдалося прымусова завяршыць: {{message}}',
  close_context_timeout: '[Patchright] Перавышаны час закрыцця Context',
  close_context_failed: '[Patchright] Не ўдалося закрыць Context: {{message}}',
  xvfb_start_failed: '[Patchright] Не ўдалося запусціць Xvfb',
  xvfb_missing_command: '[Patchright] {{command}} не знойдзены. Усталюйце xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent павінен быць цэлым лікам >= 1',
  session_unknown: '[Patchright] невядомая або ўжо закрытая сесія',
  session_ended: '[Patchright] сесія ўжо закрытая',
});
