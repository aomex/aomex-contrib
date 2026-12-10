import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** 繁體中文（台灣） */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browser 尚未就緒或已中斷連線',
  close_browser_timeout: '[Camoufox] 關閉瀏覽器逾時',
  close_browser_failed: '[Camoufox] 關閉失敗，準備強制終止：{{message}}',
  force_kill_browser: '[Camoufox] 已強制終止 Firefox 行程 pid={{pid}}',
  force_kill_failed: '[Camoufox] 強制終止失敗：{{message}}',
  close_context_timeout: '[Camoufox] 關閉 Context 逾時',
  close_context_failed: '[Camoufox] 關閉 Context 失敗：{{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb 啟動失敗',
  xvfb_missing_command: '[Camoufox] 找不到 {{command}}，請安裝 xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent 必須是 >= 1 的整數',
  session_unknown: '[Camoufox] 未知或已關閉的會話',
  session_ended: '[Camoufox] 會話已關閉',
});
