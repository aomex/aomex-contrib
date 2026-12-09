import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** th-TH */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] เบราว์เซอร์ยังไม่พร้อมหรือการเชื่อมต่อขาด',
  close_browser_timeout: '[Patchright] หมดเวลาระหว่างปิดเบราว์เซอร์',
  close_browser_failed: '[Patchright] ปิดไม่สำเร็จ กำลังบังคับหยุด: {{message}}',
  force_kill_browser: '[Patchright] บังคับหยุดโปรเซส Chromium แล้ว pid={{pid}}',
  force_kill_failed: '[Patchright] บังคับหยุดไม่สำเร็จ: {{message}}',
  close_context_timeout: '[Patchright] หมดเวลาระหว่างปิด Context',
  close_context_failed: '[Patchright] ปิด Context ไม่สำเร็จ: {{message}}',
  xvfb_start_failed: '[Patchright] เริ่ม Xvfb ไม่สำเร็จ',
  xvfb_missing_command: '[Patchright] ไม่พบ {{command}} โปรดติดตั้ง xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent ต้องเป็นจำนวนเต็ม >= 1',
  session_unknown: '[Patchright] เซสชันที่ไม่รู้จักหรือปิดไปแล้ว',
  session_ended: '[Patchright] เซสชันถูกปิดแล้ว',
});
