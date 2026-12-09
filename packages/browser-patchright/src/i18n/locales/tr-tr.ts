import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** tr-TR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Tarayıcı hazır değil veya bağlantı kesildi',
  close_browser_timeout: '[Patchright] Tarayıcı kapatılırken zaman aşımı',
  close_browser_failed:
    '[Patchright] Kapatma başarısız, zorla sonlandırılıyor: {{message}}',
  force_kill_browser: '[Patchright] Chromium işlemi zorla sonlandırıldı pid={{pid}}',
  force_kill_failed: '[Patchright] Zorla sonlandırma başarısız: {{message}}',
  close_context_timeout: '[Patchright] Context kapatılırken zaman aşımı',
  close_context_failed: '[Patchright] Context kapatılamadı: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb başlatılamadı',
  xvfb_missing_command: '[Patchright] {{command}} bulunamadı. xvfb kurun',
  max_concurrent_invalid:
    '[Patchright] maxConcurrent 1 veya daha büyük bir tam sayı olmalıdır',
  session_unknown: '[Patchright] bilinmeyen veya zaten kapatılmış oturum',
  session_ended: '[Patchright] oturum kapatıldı',
});
