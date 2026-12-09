import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ja-JP */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browser の準備ができていないか、接続が切れています',
  close_browser_timeout: '[Patchright] ブラウザの終了がタイムアウトしました',
  close_browser_failed: '[Patchright] 終了に失敗したため強制終了します：{{message}}',
  force_kill_browser: '[Patchright] Chromium プロセスを強制終了しました pid={{pid}}',
  force_kill_failed: '[Patchright] 強制終了に失敗しました：{{message}}',
  close_context_timeout: '[Patchright] Context の終了がタイムアウトしました',
  close_context_failed: '[Patchright] Context の終了に失敗しました：{{message}}',
  xvfb_start_failed: '[Patchright] Xvfb の起動に失敗しました',
  xvfb_missing_command:
    '[Patchright] {{command}} が見つかりません。xvfb をインストールしてください',
  max_concurrent_invalid:
    '[Patchright] maxConcurrent は 1 以上の整数である必要があります',
  session_unknown: '[Patchright] 不明、またはすでに閉じられたセッション',
  session_ended: '[Patchright] セッションはすでに閉じられています',
});
