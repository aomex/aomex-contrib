import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** uk-UA */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browser не готовий або з’єднання розірвано',
  close_browser_timeout: '[Camoufox] Час очікування закриття браузера вичерпано',
  close_browser_failed:
    '[Camoufox] Не вдалося закрити, примусове завершення: {{message}}',
  force_kill_browser: '[Camoufox] Процес Firefox примусово завершено, pid={{pid}}',
  force_kill_failed: '[Camoufox] Примусове завершення не вдалося: {{message}}',
  close_context_timeout: '[Camoufox] Час очікування закриття Context вичерпано',
  close_context_failed: '[Camoufox] Не вдалося закрити Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Не вдалося запустити Xvfb',
  xvfb_missing_command: '[Camoufox] {{command}} не знайдено. Встановіть xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent має бути цілим числом >= 1',
  session_unknown: '[Camoufox] невідома або вже закрита сесія',
  session_ended: '[Camoufox] сесію вже закрито',
});
