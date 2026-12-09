import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ko-KR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browser가 준비되지 않았거나 연결이 끊어졌습니다',
  close_browser_timeout: '[Patchright] 브라우저를 닫는 중 시간이 초과되었습니다',
  close_browser_failed: '[Patchright] 닫기에 실패하여 강제 종료합니다: {{message}}',
  force_kill_browser: '[Patchright] Chromium 프로세스를 강제 종료했습니다 pid={{pid}}',
  force_kill_failed: '[Patchright] 강제 종료에 실패했습니다: {{message}}',
  close_context_timeout: '[Patchright] Context를 닫는 중 시간이 초과되었습니다',
  close_context_failed: '[Patchright] Context를 닫지 못했습니다: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb를 시작하지 못했습니다',
  xvfb_missing_command:
    '[Patchright] {{command}} 을(를) 찾지 못했습니다. xvfb 를 설치하세요',
  max_concurrent_invalid: '[Patchright] maxConcurrent는 1 이상의 정수여야 합니다',
  session_unknown: '[Patchright] 알 수 없거나 이미 닫힌 세션',
  session_ended: '[Patchright] 세션이 닫혔습니다',
});
