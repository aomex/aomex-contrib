import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** bg-BG */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Браузърът не е готов или връзката е прекъсната',
  close_browser_timeout: '[Patchright] Времето за затваряне на браузъра изтече',
  close_browser_failed:
    '[Patchright] Затварянето не успя, принудително спиране: {{message}}',
  force_kill_browser:
    '[Patchright] Процесът на Chromium е принудително спрян, pid={{pid}}',
  force_kill_failed: '[Patchright] Принудителното спиране не успя: {{message}}',
  close_context_timeout: '[Patchright] Времето за затваряне на Context изтече',
  close_context_failed: '[Patchright] Context не можа да се затвори: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb не можа да се стартира',
  xvfb_missing_command: '[Patchright] {{command}} не е намерен. Инсталирайте xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent трябва да е цяло число >= 1',
  session_unknown: '[Patchright] неизвестна или вече затворена сесия',
  session_ended: '[Patchright] сесията е затворена',
});
