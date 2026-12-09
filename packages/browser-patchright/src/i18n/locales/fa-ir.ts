import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** fa-IR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] مرورگر آماده نیست یا اتصال قطع شده است',
  close_browser_timeout: '[Patchright] مهلت بستن مرورگر به پایان رسید',
  close_browser_failed: '[Patchright] بستن ناموفق بود، توقف اجباری: {{message}}',
  force_kill_browser: '[Patchright] فرایند Chromium به‌اجبار متوقف شد pid={{pid}}',
  force_kill_failed: '[Patchright] توقف اجباری ناموفق بود: {{message}}',
  close_context_timeout: '[Patchright] مهلت بستن Context به پایان رسید',
  close_context_failed: '[Patchright] بستن Context ناموفق بود: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb راه‌اندازی نشد',
  xvfb_missing_command: '[Patchright] {{command}} پیدا نشد. xvfb را نصب کنید',
  max_concurrent_invalid: '[Patchright] maxConcurrent باید عدد صحیحی >= 1 باشد',
  session_unknown: '[Patchright] نشست ناشناخته یا قبلاً بسته شده',
  session_ended: '[Patchright] نشست بسته شده است',
});
