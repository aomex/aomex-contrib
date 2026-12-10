import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** id-ID */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Browser belum siap atau koneksi terputus',
  close_browser_timeout: '[Camoufox] Waktu habis saat menutup browser',
  close_browser_failed:
    '[Camoufox] Gagal menutup, menghentikan secara paksa: {{message}}',
  force_kill_browser: '[Camoufox] Proses Firefox dihentikan secara paksa pid={{pid}}',
  force_kill_failed: '[Camoufox] Penghentian paksa gagal: {{message}}',
  close_context_timeout: '[Camoufox] Waktu habis saat menutup Context',
  close_context_failed: '[Camoufox] Gagal menutup Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb gagal dimulai',
  xvfb_missing_command: '[Camoufox] {{command}} tidak ditemukan. Pasang xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent harus berupa bilangan bulat >= 1',
  session_unknown: '[Camoufox] sesi tidak dikenal atau sudah ditutup',
  session_ended: '[Camoufox] sesi sudah ditutup',
});
