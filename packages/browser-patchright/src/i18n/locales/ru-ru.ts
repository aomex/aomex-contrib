import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ru-RU */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browser не готов или соединение разорвано',
  close_browser_timeout: '[Patchright] Превышено время закрытия браузера',
  close_browser_failed:
    '[Patchright] Не удалось закрыть, принудительное завершение: {{message}}',
  force_kill_browser: '[Patchright] Процесс Chromium принудительно завершён, pid={{pid}}',
  force_kill_failed: '[Patchright] Не удалось принудительно завершить: {{message}}',
  close_context_timeout: '[Patchright] Превышено время закрытия Context',
  close_context_failed: '[Patchright] Не удалось закрыть Context: {{message}}',
  xvfb_start_failed: '[Patchright] Не удалось запустить Xvfb',
  xvfb_missing_command: '[Patchright] {{command}} не найден. Установите xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent должен быть целым числом >= 1',
  session_unknown: '[Patchright] неизвестная или уже закрытая сессия',
  session_ended: '[Patchright] сессия уже закрыта',
});
