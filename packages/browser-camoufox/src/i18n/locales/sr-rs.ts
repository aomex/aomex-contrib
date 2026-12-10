import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** sr-RS */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Прегледач није спреман или је веза прекинута',
  close_browser_timeout: '[Camoufox] Истекло је време при затварању прегледача',
  close_browser_failed:
    '[Camoufox] Затварање није успело, принудно заустављање: {{message}}',
  force_kill_browser: '[Camoufox] Процес Firefox је принудно заустављен, pid={{pid}}',
  force_kill_failed: '[Camoufox] Принудно заустављање није успело: {{message}}',
  close_context_timeout: '[Camoufox] Истекло је време при затварању Context',
  close_context_failed: '[Camoufox] Context није могуће затворити: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb није могуће покренути',
  xvfb_missing_command: '[Camoufox] {{command}} није пронађен. Инсталирајте xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent мора бити цео број >= 1',
  session_unknown: '[Camoufox] непозната или већ затворена сесија',
  session_ended: '[Camoufox] сесија је затворена',
});
