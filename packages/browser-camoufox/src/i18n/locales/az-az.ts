import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** az-AZ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Brauzer hazır deyil və ya bağlantı kəsilib',
  close_browser_timeout: '[Camoufox] Brauzeri bağlamaq vaxtı bitdi',
  close_browser_failed: '[Camoufox] Bağlamaq alınmadı, məcburi dayandırılır: {{message}}',
  force_kill_browser: '[Camoufox] Firefox prosesi məcburi dayandırıldı pid={{pid}}',
  force_kill_failed: '[Camoufox] Məcburi dayandırma alınmadı: {{message}}',
  close_context_timeout: '[Camoufox] Context bağlamaq vaxtı bitdi',
  close_context_failed: '[Camoufox] Context bağlanmadı: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb işə salına bilmədi',
  xvfb_missing_command: '[Camoufox] {{command}} tapılmadı. xvfb quraşdırın',
  max_concurrent_invalid:
    '[Camoufox] maxConcurrent 1-dən böyük və ya bərabər tam ədəd olmalıdır',
  session_unknown: '[Camoufox] naməlum və ya artıq bağlanmış sessiya',
  session_ended: '[Camoufox] sessiya artıq bağlanıb',
});
