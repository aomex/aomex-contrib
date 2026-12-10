import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ja-JP */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browser の準備ができていないか、接続が切れています',
  close_browser_timeout: '[Camoufox] ブラウザの終了がタイムアウトしました',
  close_browser_failed: '[Camoufox] 終了に失敗したため強制終了します：{{message}}',
  force_kill_browser: '[Camoufox] Firefox プロセスを強制終了しました pid={{pid}}',
  force_kill_failed: '[Camoufox] 強制終了に失敗しました：{{message}}',
  close_context_timeout: '[Camoufox] Context の終了がタイムアウトしました',
  close_context_failed: '[Camoufox] Context の終了に失敗しました：{{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb の起動に失敗しました',
  xvfb_missing_command:
    '[Camoufox] {{command}} が見つかりません。xvfb をインストールしてください',
  max_concurrent_invalid: '[Camoufox] maxConcurrent は 1 以上の整数である必要があります',
  session_unknown: '[Camoufox] 不明、またはすでに閉じられたセッション',
  session_ended: '[Camoufox] セッションはすでに閉じられています',
});
