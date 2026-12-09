import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ur-PK */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] براؤزر تیار نہیں یا کنکشن منقطع ہو گیا',
  close_browser_timeout: '[Patchright] براؤزر بند کرتے وقت وقت ختم ہو گیا',
  close_browser_failed:
    '[Patchright] بند کرنا ناکام، زبردستی روکا جا رہا ہے: {{message}}',
  force_kill_browser: '[Patchright] Chromium عمل زبردستی روک دیا گیا pid={{pid}}',
  force_kill_failed: '[Patchright] زبردستی روکنا ناکام: {{message}}',
  close_context_timeout: '[Patchright] Context بند کرتے وقت وقت ختم ہو گیا',
  close_context_failed: '[Patchright] Context بند کرنا ناکام: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb شروع نہیں ہو سکا',
  xvfb_missing_command: '[Patchright] {{command}} نہیں ملا۔ xvfb انسٹال کریں',
  max_concurrent_invalid: '[Patchright] maxConcurrent 1 یا اس سے بڑا عدد صحیح ہونا چاہیے',
  session_unknown: '[Patchright] نامعلوم یا پہلے سے بند سیشن',
  session_ended: '[Patchright] سیشن بند ہو چکا ہے',
});
