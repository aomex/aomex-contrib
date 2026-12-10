import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** hy-AM */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Զննարկիչը պատրաստ չէ կամ կապն ընդհատվել է',
  close_browser_timeout: '[Camoufox] Զննարկիչը փակելիս ժամանակը սպառվեց',
  close_browser_failed: '[Camoufox] Փակումը ձախողվեց, հարկադիր ավարտ՝ {{message}}',
  force_kill_browser: '[Camoufox] Firefox գործընթացը հարկադրաբար ավարտվեց pid={{pid}}',
  force_kill_failed: '[Camoufox] Հարկադիր ավարտը ձախողվեց՝ {{message}}',
  close_context_timeout: '[Camoufox] Context-ը փակելիս ժամանակը սպառվեց',
  close_context_failed: '[Camoufox] Context-ը փակել չհաջողվեց՝ {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb-ն գործարկել չհաջողվեց',
  xvfb_missing_command: '[Camoufox] {{command}}-ը չի գտնվել։ Տեղադրեք xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent-ը պետք է լինի >= 1 ամբողջ թիվ',
  session_unknown: '[Camoufox] անհայտ կամ արդեն փակված սեսիա',
  session_ended: '[Camoufox] սեսիան փակված է',
});
