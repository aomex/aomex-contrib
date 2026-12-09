import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** bn-BD */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] ব্রাউজার প্রস্তুত নয় বা সংযোগ বিচ্ছিন্ন হয়েছে',
  close_browser_timeout: '[Patchright] ব্রাউজার বন্ধ করতে সময় শেষ',
  close_browser_failed: '[Patchright] বন্ধ করা যায়নি, জোর করে বন্ধ করা হচ্ছে: {{message}}',
  force_kill_browser: '[Patchright] Chromium প্রক্রিয়া জোর করে বন্ধ করা হয়েছে pid={{pid}}',
  force_kill_failed: '[Patchright] জোর করে বন্ধ করা যায়নি: {{message}}',
  close_context_timeout: '[Patchright] Context বন্ধ করতে সময় শেষ',
  close_context_failed: '[Patchright] Context বন্ধ করা যায়নি: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb চালু করা যায়নি',
  xvfb_missing_command: '[Patchright] {{command}} পাওয়া যায়নি। xvfb ইনস্টল করুন',
  max_concurrent_invalid:
    '[Patchright] maxConcurrent অবশ্যই 1 বা তার বেশি একটি পূর্ণসংখ্যা হতে হবে',
  session_unknown: '[Patchright] অজানা বা ইতিমধ্যে বন্ধ সেশন',
  session_ended: '[Patchright] সেশন বন্ধ হয়ে গেছে',
});
