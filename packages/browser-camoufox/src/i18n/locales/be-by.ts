import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** be-BY */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browser не гатовы або злучэнне разарвана',
  close_browser_timeout: '[Camoufox] Перавышаны час закрыцця браўзера',
  close_browser_failed:
    '[Camoufox] Не ўдалося закрыць, прымусовае завяршэнне: {{message}}',
  force_kill_browser: '[Camoufox] Працэс Firefox прымусова завяршоны, pid={{pid}}',
  force_kill_failed: '[Camoufox] Не ўдалося прымусова завяршыць: {{message}}',
  close_context_timeout: '[Camoufox] Перавышаны час закрыцця Context',
  close_context_failed: '[Camoufox] Не ўдалося закрыць Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Не ўдалося запусціць Xvfb',
  xvfb_missing_command: '[Camoufox] {{command}} не знойдзены. Усталюйце xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent павінен быць цэлым лікам >= 1',
  session_unknown: '[Camoufox] невядомая або ўжо закрытая сесія',
  session_ended: '[Camoufox] сесія ўжо закрытая',
});
