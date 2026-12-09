import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** tk-TM */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Brauzer taýýar däl ýa-da birikme kesildi',
  close_browser_timeout: '[Patchright] Brauzeri ýapmak wagty gutardy',
  close_browser_failed:
    '[Patchright] Ýapmak başa barmady, mejbury duruzulýar: {{message}}',
  force_kill_browser: '[Patchright] Chromium prosesi mejbury duruzyldy pid={{pid}}',
  force_kill_failed: '[Patchright] Mejbury duruzmak başa barmady: {{message}}',
  close_context_timeout: '[Patchright] Context ýapmak wagty gutardy',
  close_context_failed: '[Patchright] Context ýapylmady: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb başladylmady',
  xvfb_missing_command: '[Patchright] {{command}} tapylmady. xvfb guruň',
  max_concurrent_invalid: '[Patchright] maxConcurrent >= 1 bitin san bolmaly',
  session_unknown: '[Patchright] näbelli ýa-da eýýäm ýapylan sessiýa',
  session_ended: '[Patchright] sessiýa ýapyldy',
});
