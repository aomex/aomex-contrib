import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** kk-KZ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Браузер дайын емес немесе байланыс үзілді',
  close_browser_timeout: '[Camoufox] Браузерді жабу уақыты аяқталды',
  close_browser_failed: '[Camoufox] Жабу сәтсіз, мәжбүрлеп тоқтатылады: {{message}}',
  force_kill_browser: '[Camoufox] Firefox процесі мәжбүрлеп тоқтатылды pid={{pid}}',
  force_kill_failed: '[Camoufox] Мәжбүрлеп тоқтату сәтсіз: {{message}}',
  close_context_timeout: '[Camoufox] Context жабу уақыты аяқталды',
  close_context_failed: '[Camoufox] Context жабылмады: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb іске қосылмады',
  xvfb_missing_command: '[Camoufox] {{command}} табылмады. xvfb орнатыңыз',
  max_concurrent_invalid: '[Camoufox] maxConcurrent >= 1 бүтін сан болуы керек',
  session_unknown: '[Camoufox] белгісіз немесе бұрын жабылған сессия',
  session_ended: '[Camoufox] сессия жабылған',
});
