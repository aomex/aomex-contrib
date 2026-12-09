import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** vi-VN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Trình duyệt chưa sẵn sàng hoặc đã mất kết nối',
  close_browser_timeout: '[Patchright] Hết thời gian khi đóng trình duyệt',
  close_browser_failed: '[Patchright] Đóng thất bại, buộc dừng: {{message}}',
  force_kill_browser: '[Patchright] Đã buộc dừng tiến trình Chromium pid={{pid}}',
  force_kill_failed: '[Patchright] Buộc dừng thất bại: {{message}}',
  close_context_timeout: '[Patchright] Hết thời gian khi đóng Context',
  close_context_failed: '[Patchright] Đóng Context thất bại: {{message}}',
  xvfb_start_failed: '[Patchright] Khởi động Xvfb thất bại',
  xvfb_missing_command: '[Patchright] Không tìm thấy {{command}}. Hãy cài xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent phải là số nguyên >= 1',
  session_unknown: '[Patchright] phiên không xác định hoặc đã đóng',
  session_ended: '[Patchright] phiên đã được đóng',
});
