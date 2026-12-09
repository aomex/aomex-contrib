import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ar-EG */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] المتصفح غير جاهز أو انقطع الاتصال',
  close_browser_timeout: '[Patchright] انتهت المهلة أثناء إغلاق المتصفح',
  close_browser_failed: '[Patchright] فشل الإغلاق، سيتم الإنهاء القسري: {{message}}',
  force_kill_browser: '[Patchright] تم إنهاء عملية Chromium قسرًا pid={{pid}}',
  force_kill_failed: '[Patchright] فشل الإنهاء القسري: {{message}}',
  close_context_timeout: '[Patchright] انتهت المهلة أثناء إغلاق Context',
  close_context_failed: '[Patchright] فشل إغلاق Context: {{message}}',
  xvfb_start_failed: '[Patchright] فشل تشغيل Xvfb',
  xvfb_missing_command: '[Patchright] لم يُعثر على {{command}}. ثبّت xvfb',
  max_concurrent_invalid: '[Patchright] يجب أن يكون maxConcurrent عددًا صحيحًا >= 1',
  session_unknown: '[Patchright] جلسة غير معروفة أو مغلقة بالفعل',
  session_ended: '[Patchright] تم إغلاق الجلسة',
});
