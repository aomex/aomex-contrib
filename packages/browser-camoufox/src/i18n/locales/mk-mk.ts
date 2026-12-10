import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** mk-MK */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Прелистувачот не е подготвен или врската е прекината',
  close_browser_timeout: '[Camoufox] Истече времето при затворање на прелистувачот',
  close_browser_failed: '[Camoufox] Затворањето не успеа, принудно запирање: {{message}}',
  force_kill_browser: '[Camoufox] Процесот Firefox е принудно запрен, pid={{pid}}',
  force_kill_failed: '[Camoufox] Принудното запирање не успеа: {{message}}',
  close_context_timeout: '[Camoufox] Истече времето при затворање на Context',
  close_context_failed: '[Camoufox] Context не може да се затвори: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb не може да се стартува',
  xvfb_missing_command: '[Camoufox] {{command}} не е пронајден. Инсталирајте xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent мора да биде цел број >= 1',
  session_unknown: '[Camoufox] непозната или веќе затворена сесија',
  session_ended: '[Camoufox] сесијата е затворена',
});
