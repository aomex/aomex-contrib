import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** mk-MK */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Прелистувачот не е подготвен или врската е прекината',
  close_browser_timeout: '[Patchright] Истече времето при затворање на прелистувачот',
  close_browser_failed:
    '[Patchright] Затворањето не успеа, принудно запирање: {{message}}',
  force_kill_browser: '[Patchright] Процесот Chromium е принудно запрен, pid={{pid}}',
  force_kill_failed: '[Patchright] Принудното запирање не успеа: {{message}}',
  close_context_timeout: '[Patchright] Истече времето при затворање на Context',
  close_context_failed: '[Patchright] Context не може да се затвори: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb не може да се стартува',
  xvfb_missing_command: '[Patchright] {{command}} не е пронајден. Инсталирајте xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent мора да биде цел број >= 1',
  session_unknown: '[Patchright] непозната или веќе затворена сесија',
  session_ended: '[Patchright] сесијата е затворена',
});
