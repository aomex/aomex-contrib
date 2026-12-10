import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** tr-TR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Tarayıcı hazır değil veya bağlantı kesildi',
  close_browser_timeout: '[Camoufox] Tarayıcı kapatılırken zaman aşımı',
  close_browser_failed:
    '[Camoufox] Kapatma başarısız, zorla sonlandırılıyor: {{message}}',
  force_kill_browser: '[Camoufox] Firefox işlemi zorla sonlandırıldı pid={{pid}}',
  force_kill_failed: '[Camoufox] Zorla sonlandırma başarısız: {{message}}',
  close_context_timeout: '[Camoufox] Context kapatılırken zaman aşımı',
  close_context_failed: '[Camoufox] Context kapatılamadı: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb başlatılamadı',
  xvfb_missing_command: '[Camoufox] {{command}} bulunamadı. xvfb kurun',
  max_concurrent_invalid:
    '[Camoufox] maxConcurrent 1 veya daha büyük bir tam sayı olmalıdır',
  session_unknown: '[Camoufox] bilinmeyen veya zaten kapatılmış oturum',
  session_ended: '[Camoufox] oturum kapatıldı',
});
