import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** bn-BD */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] ব্রাউজার প্রস্তুত নয় বা সংযোগ বিচ্ছিন্ন হয়েছে',
  close_browser_timeout: '[Camoufox] ব্রাউজার বন্ধ করতে সময় শেষ',
  close_browser_failed: '[Camoufox] বন্ধ করা যায়নি, জোর করে বন্ধ করা হচ্ছে: {{message}}',
  force_kill_browser: '[Camoufox] Firefox প্রক্রিয়া জোর করে বন্ধ করা হয়েছে pid={{pid}}',
  force_kill_failed: '[Camoufox] জোর করে বন্ধ করা যায়নি: {{message}}',
  close_context_timeout: '[Camoufox] Context বন্ধ করতে সময় শেষ',
  close_context_failed: '[Camoufox] Context বন্ধ করা যায়নি: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb চালু করা যায়নি',
  xvfb_missing_command: '[Camoufox] {{command}} পাওয়া যায়নি। xvfb ইনস্টল করুন',
  max_concurrent_invalid:
    '[Camoufox] maxConcurrent অবশ্যই 1 বা তার বেশি একটি পূর্ণসংখ্যা হতে হবে',
  session_unknown: '[Camoufox] অজানা বা ইতিমধ্যে বন্ধ সেশন',
  session_ended: '[Camoufox] সেশন বন্ধ হয়ে গেছে',
});
