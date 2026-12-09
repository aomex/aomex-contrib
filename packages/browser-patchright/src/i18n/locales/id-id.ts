import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** id-ID */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Browser belum siap atau koneksi terputus',
  close_browser_timeout: '[Patchright] Waktu habis saat menutup browser',
  close_browser_failed:
    '[Patchright] Gagal menutup, menghentikan secara paksa: {{message}}',
  force_kill_browser: '[Patchright] Proses Chromium dihentikan secara paksa pid={{pid}}',
  force_kill_failed: '[Patchright] Penghentian paksa gagal: {{message}}',
  close_context_timeout: '[Patchright] Waktu habis saat menutup Context',
  close_context_failed: '[Patchright] Gagal menutup Context: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb gagal dimulai',
  xvfb_missing_command: '[Patchright] {{command}} tidak ditemukan. Pasang xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent harus berupa bilangan bulat >= 1',
  session_unknown: '[Patchright] sesi tidak dikenal atau sudah ditutup',
  session_ended: '[Patchright] sesi sudah ditutup',
});
