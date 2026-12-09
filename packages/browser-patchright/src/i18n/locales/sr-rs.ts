import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** sr-RS */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Прегледач није спреман или је веза прекинута',
  close_browser_timeout: '[Patchright] Истекло је време при затварању прегледача',
  close_browser_failed:
    '[Patchright] Затварање није успело, принудно заустављање: {{message}}',
  force_kill_browser: '[Patchright] Процес Chromium је принудно заустављен, pid={{pid}}',
  force_kill_failed: '[Patchright] Принудно заустављање није успело: {{message}}',
  close_context_timeout: '[Patchright] Истекло је време при затварању Context',
  close_context_failed: '[Patchright] Context није могуће затворити: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb није могуће покренути',
  xvfb_missing_command: '[Patchright] {{command}} није пронађен. Инсталирајте xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent мора бити цео број >= 1',
  session_unknown: '[Patchright] непозната или већ затворена сесија',
  session_ended: '[Patchright] сесија је затворена',
});
