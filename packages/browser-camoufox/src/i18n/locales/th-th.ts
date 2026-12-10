import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** th-TH */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] เบราว์เซอร์ยังไม่พร้อมหรือการเชื่อมต่อขาด',
  close_browser_timeout: '[Camoufox] หมดเวลาระหว่างปิดเบราว์เซอร์',
  close_browser_failed: '[Camoufox] ปิดไม่สำเร็จ กำลังบังคับหยุด: {{message}}',
  force_kill_browser: '[Camoufox] บังคับหยุดโปรเซส Firefox แล้ว pid={{pid}}',
  force_kill_failed: '[Camoufox] บังคับหยุดไม่สำเร็จ: {{message}}',
  close_context_timeout: '[Camoufox] หมดเวลาระหว่างปิด Context',
  close_context_failed: '[Camoufox] ปิด Context ไม่สำเร็จ: {{message}}',
  xvfb_start_failed: '[Camoufox] เริ่ม Xvfb ไม่สำเร็จ',
  xvfb_missing_command: '[Camoufox] ไม่พบ {{command}} โปรดติดตั้ง xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent ต้องเป็นจำนวนเต็ม >= 1',
  session_unknown: '[Camoufox] เซสชันที่ไม่รู้จักหรือปิดไปแล้ว',
  session_ended: '[Camoufox] เซสชันถูกปิดแล้ว',
});
