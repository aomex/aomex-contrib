import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** vi-VN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Trình duyệt chưa sẵn sàng hoặc đã mất kết nối',
  close_browser_timeout: '[Camoufox] Hết thời gian khi đóng trình duyệt',
  close_browser_failed: '[Camoufox] Đóng thất bại, buộc dừng: {{message}}',
  force_kill_browser: '[Camoufox] Đã buộc dừng tiến trình Firefox pid={{pid}}',
  force_kill_failed: '[Camoufox] Buộc dừng thất bại: {{message}}',
  close_context_timeout: '[Camoufox] Hết thời gian khi đóng Context',
  close_context_failed: '[Camoufox] Đóng Context thất bại: {{message}}',
  xvfb_start_failed: '[Camoufox] Khởi động Xvfb thất bại',
  xvfb_missing_command: '[Camoufox] Không tìm thấy {{command}}. Hãy cài xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent phải là số nguyên >= 1',
  session_unknown: '[Camoufox] phiên không xác định hoặc đã đóng',
  session_ended: '[Camoufox] phiên đã được đóng',
});
