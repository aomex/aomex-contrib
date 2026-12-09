import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** az-AZ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Brauzer hazır deyil və ya bağlantı kəsilib',
  close_browser_timeout: '[Patchright] Brauzeri bağlamaq vaxtı bitdi',
  close_browser_failed:
    '[Patchright] Bağlamaq alınmadı, məcburi dayandırılır: {{message}}',
  force_kill_browser: '[Patchright] Chromium prosesi məcburi dayandırıldı pid={{pid}}',
  force_kill_failed: '[Patchright] Məcburi dayandırma alınmadı: {{message}}',
  close_context_timeout: '[Patchright] Context bağlamaq vaxtı bitdi',
  close_context_failed: '[Patchright] Context bağlanmadı: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb işə salına bilmədi',
  xvfb_missing_command: '[Patchright] {{command}} tapılmadı. xvfb quraşdırın',
  max_concurrent_invalid:
    '[Patchright] maxConcurrent 1-dən böyük və ya bərabər tam ədəd olmalıdır',
  session_unknown: '[Patchright] naməlum və ya artıq bağlanmış sessiya',
  session_ended: '[Patchright] sessiya artıq bağlanıb',
});
