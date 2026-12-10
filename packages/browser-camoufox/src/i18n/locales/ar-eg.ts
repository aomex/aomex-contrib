import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ar-EG */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] المتصفح غير جاهز أو انقطع الاتصال',
  close_browser_timeout: '[Camoufox] انتهت المهلة أثناء إغلاق المتصفح',
  close_browser_failed: '[Camoufox] فشل الإغلاق، سيتم الإنهاء القسري: {{message}}',
  force_kill_browser: '[Camoufox] تم إنهاء عملية Firefox قسرًا pid={{pid}}',
  force_kill_failed: '[Camoufox] فشل الإنهاء القسري: {{message}}',
  close_context_timeout: '[Camoufox] انتهت المهلة أثناء إغلاق Context',
  close_context_failed: '[Camoufox] فشل إغلاق Context: {{message}}',
  xvfb_start_failed: '[Camoufox] فشل تشغيل Xvfb',
  xvfb_missing_command: '[Camoufox] لم يُعثر على {{command}}. ثبّت xvfb',
  max_concurrent_invalid: '[Camoufox] يجب أن يكون maxConcurrent عددًا صحيحًا >= 1',
  session_unknown: '[Camoufox] جلسة غير معروفة أو مغلقة بالفعل',
  session_ended: '[Camoufox] تم إغلاق الجلسة',
});
