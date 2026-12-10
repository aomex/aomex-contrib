import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ru-RU */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browser не готов или соединение разорвано',
  close_browser_timeout: '[Camoufox] Превышено время закрытия браузера',
  close_browser_failed:
    '[Camoufox] Не удалось закрыть, принудительное завершение: {{message}}',
  force_kill_browser: '[Camoufox] Процесс Firefox принудительно завершён, pid={{pid}}',
  force_kill_failed: '[Camoufox] Не удалось принудительно завершить: {{message}}',
  close_context_timeout: '[Camoufox] Превышено время закрытия Context',
  close_context_failed: '[Camoufox] Не удалось закрыть Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Не удалось запустить Xvfb',
  xvfb_missing_command: '[Camoufox] {{command}} не найден. Установите xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent должен быть целым числом >= 1',
  session_unknown: '[Camoufox] неизвестная или уже закрытая сессия',
  session_ended: '[Camoufox] сессия уже закрыта',
});
