import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** kk-KZ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Браузер дайын емес немесе байланыс үзілді',
  close_browser_timeout: '[Patchright] Браузерді жабу уақыты аяқталды',
  close_browser_failed: '[Patchright] Жабу сәтсіз, мәжбүрлеп тоқтатылады: {{message}}',
  force_kill_browser: '[Patchright] Chromium процесі мәжбүрлеп тоқтатылды pid={{pid}}',
  force_kill_failed: '[Patchright] Мәжбүрлеп тоқтату сәтсіз: {{message}}',
  close_context_timeout: '[Patchright] Context жабу уақыты аяқталды',
  close_context_failed: '[Patchright] Context жабылмады: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb іске қосылмады',
  xvfb_missing_command: '[Patchright] {{command}} табылмады. xvfb орнатыңыз',
  max_concurrent_invalid: '[Patchright] maxConcurrent >= 1 бүтін сан болуы керек',
  session_unknown: '[Patchright] белгісіз немесе бұрын жабылған сессия',
  session_ended: '[Patchright] сессия жабылған',
});
