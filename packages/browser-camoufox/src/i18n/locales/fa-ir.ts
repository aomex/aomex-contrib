import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** fa-IR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] مرورگر آماده نیست یا اتصال قطع شده است',
  close_browser_timeout: '[Camoufox] مهلت بستن مرورگر به پایان رسید',
  close_browser_failed: '[Camoufox] بستن ناموفق بود، توقف اجباری: {{message}}',
  force_kill_browser: '[Camoufox] فرایند Firefox به‌اجبار متوقف شد pid={{pid}}',
  force_kill_failed: '[Camoufox] توقف اجباری ناموفق بود: {{message}}',
  close_context_timeout: '[Camoufox] مهلت بستن Context به پایان رسید',
  close_context_failed: '[Camoufox] بستن Context ناموفق بود: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb راه‌اندازی نشد',
  xvfb_missing_command: '[Camoufox] {{command}} پیدا نشد. xvfb را نصب کنید',
  max_concurrent_invalid: '[Camoufox] maxConcurrent باید عدد صحیحی >= 1 باشد',
  session_unknown: '[Camoufox] نشست ناشناخته یا قبلاً بسته شده',
  session_ended: '[Camoufox] نشست بسته شده است',
});
