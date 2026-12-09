import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** be-BY */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browser не гатовы або злучэнне разарвана',
  close_browser_timeout: 'Перавышаны час закрыцця браўзера',
  close_browser_failed:
    '[Patchright] Не ўдалося закрыць, прымусовае завяршэнне: {{message}}',
  force_kill_browser: '[Patchright] Працэс Chromium прымусова завяршоны, pid={{pid}}',
  force_kill_failed: '[Patchright] Не ўдалося прымусова завяршыць: {{message}}',
  close_context_timeout: 'Перавышаны час закрыцця Context',
  close_context_failed: '[Patchright] Не ўдалося закрыць Context: {{message}}',
  xvfb_exited: 'Xvfb завяршыўся, code={{code}}',
  xvfb_start_failed: 'Не ўдалося запусціць Xvfb',
  max_concurrent_invalid: 'maxConcurrent павінен быць цэлым лікам >= 1',
});
