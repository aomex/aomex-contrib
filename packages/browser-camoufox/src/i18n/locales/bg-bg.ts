import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** bg-BG */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Браузърът не е готов или връзката е прекъсната',
  close_browser_timeout: '[Camoufox] Времето за затваряне на браузъра изтече',
  close_browser_failed:
    '[Camoufox] Затварянето не успя, принудително спиране: {{message}}',
  force_kill_browser: '[Camoufox] Процесът на Firefox е принудително спрян, pid={{pid}}',
  force_kill_failed: '[Camoufox] Принудителното спиране не успя: {{message}}',
  close_context_timeout: '[Camoufox] Времето за затваряне на Context изтече',
  close_context_failed: '[Camoufox] Context не можа да се затвори: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb не можа да се стартира',
  xvfb_missing_command: '[Camoufox] {{command}} не е намерен. Инсталирайте xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent трябва да е цяло число >= 1',
  session_unknown: '[Camoufox] неизвестна или вече затворена сесия',
  session_ended: '[Camoufox] сесията е затворена',
});
