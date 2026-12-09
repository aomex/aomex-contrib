import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** uk-UA */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browser не готовий або з’єднання розірвано',
  close_browser_timeout: '[Patchright] Час очікування закриття браузера вичерпано',
  close_browser_failed:
    '[Patchright] Не вдалося закрити, примусове завершення: {{message}}',
  force_kill_browser: '[Patchright] Процес Chromium примусово завершено, pid={{pid}}',
  force_kill_failed: '[Patchright] Примусове завершення не вдалося: {{message}}',
  close_context_timeout: '[Patchright] Час очікування закриття Context вичерпано',
  close_context_failed: '[Patchright] Не вдалося закрити Context: {{message}}',
  xvfb_start_failed: '[Patchright] Не вдалося запустити Xvfb',
  xvfb_missing_command: '[Patchright] {{command}} не знайдено. Встановіть xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent має бути цілим числом >= 1',
  session_unknown: '[Patchright] невідома або вже закрита сесія',
  session_ended: '[Patchright] сесію вже закрито',
});
