import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** tk-TM */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Brauzer taýýar däl ýa-da birikme kesildi',
  close_browser_timeout: '[Camoufox] Brauzeri ýapmak wagty gutardy',
  close_browser_failed: '[Camoufox] Ýapmak başa barmady, mejbury duruzulýar: {{message}}',
  force_kill_browser: '[Camoufox] Firefox prosesi mejbury duruzyldy pid={{pid}}',
  force_kill_failed: '[Camoufox] Mejbury duruzmak başa barmady: {{message}}',
  close_context_timeout: '[Camoufox] Context ýapmak wagty gutardy',
  close_context_failed: '[Camoufox] Context ýapylmady: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb başladylmady',
  xvfb_missing_command: '[Camoufox] {{command}} tapylmady. xvfb guruň',
  max_concurrent_invalid: '[Camoufox] maxConcurrent >= 1 bitin san bolmaly',
  session_unknown: '[Camoufox] näbelli ýa-da eýýäm ýapylan sessiýa',
  session_ended: '[Camoufox] sessiýa ýapyldy',
});
