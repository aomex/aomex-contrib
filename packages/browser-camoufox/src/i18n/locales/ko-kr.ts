import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ko-KR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browser가 준비되지 않았거나 연결이 끊어졌습니다',
  close_browser_timeout: '[Camoufox] 브라우저를 닫는 중 시간이 초과되었습니다',
  close_browser_failed: '[Camoufox] 닫기에 실패하여 강제 종료합니다: {{message}}',
  force_kill_browser: '[Camoufox] Firefox 프로세스를 강제 종료했습니다 pid={{pid}}',
  force_kill_failed: '[Camoufox] 강제 종료에 실패했습니다: {{message}}',
  close_context_timeout: '[Camoufox] Context를 닫는 중 시간이 초과되었습니다',
  close_context_failed: '[Camoufox] Context를 닫지 못했습니다: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb를 시작하지 못했습니다',
  xvfb_missing_command:
    '[Camoufox] {{command}} 을(를) 찾지 못했습니다. xvfb 를 설치하세요',
  max_concurrent_invalid: '[Camoufox] maxConcurrent는 1 이상의 정수여야 합니다',
  session_unknown: '[Camoufox] 알 수 없거나 이미 닫힌 세션',
  session_ended: '[Camoufox] 세션이 닫혔습니다',
});
