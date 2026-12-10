import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ur-PK */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] براؤزر تیار نہیں یا کنکشن منقطع ہو گیا',
  close_browser_timeout: '[Camoufox] براؤزر بند کرتے وقت وقت ختم ہو گیا',
  close_browser_failed: '[Camoufox] بند کرنا ناکام، زبردستی روکا جا رہا ہے: {{message}}',
  force_kill_browser: '[Camoufox] Firefox عمل زبردستی روک دیا گیا pid={{pid}}',
  force_kill_failed: '[Camoufox] زبردستی روکنا ناکام: {{message}}',
  close_context_timeout: '[Camoufox] Context بند کرتے وقت وقت ختم ہو گیا',
  close_context_failed: '[Camoufox] Context بند کرنا ناکام: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb شروع نہیں ہو سکا',
  xvfb_missing_command: '[Camoufox] {{command}} نہیں ملا۔ xvfb انسٹال کریں',
  max_concurrent_invalid: '[Camoufox] maxConcurrent 1 یا اس سے بڑا عدد صحیح ہونا چاہیے',
  session_unknown: '[Camoufox] نامعلوم یا پہلے سے بند سیشن',
  session_ended: '[Camoufox] سیشن بند ہو چکا ہے',
});
