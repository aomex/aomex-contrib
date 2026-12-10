import { I18n } from '@aomex/common';

export const zh = I18n.define({
  browser_not_ready: '[Camoufox] Browser 未就绪或已断开',
  close_browser_timeout: '[Camoufox] 关闭浏览器超时',
  close_browser_failed: '[Camoufox] 关闭失败，准备强杀：{{message}}',
  force_kill_browser: '[Camoufox] 已强杀 Firefox 进程 pid={{pid}}',
  force_kill_failed: '[Camoufox] 强杀失败：{{message}}',
  close_context_timeout: '[Camoufox] 关闭 Context 超时',
  close_context_failed: '[Camoufox] 关闭 Context 失败：{{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb 启动失败',
  xvfb_missing_command: '[Camoufox] 未找到 {{command}}，请安装 xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent 必须是 >= 1 的整数',
  session_unknown: '[Camoufox] 未知或已关闭的会话',
  session_ended: '[Camoufox] 会话已关闭',
});
