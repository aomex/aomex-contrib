import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ms-MY */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Pelayar belum sedia atau sambungan terputus',
  close_browser_timeout: '[Camoufox] Masa tamat semasa menutup pelayar',
  close_browser_failed:
    '[Camoufox] Gagal menutup, menghentikan secara paksa: {{message}}',
  force_kill_browser: '[Camoufox] Proses Firefox dihentikan secara paksa pid={{pid}}',
  force_kill_failed: '[Camoufox] Penghentian paksa gagal: {{message}}',
  close_context_timeout: '[Camoufox] Masa tamat semasa menutup Context',
  close_context_failed: '[Camoufox] Gagal menutup Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb gagal dimulakan',
  xvfb_missing_command: '[Camoufox] {{command}} tidak dijumpai. Pasang xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent mestilah integer >= 1',
  session_unknown: '[Camoufox] sesi tidak diketahui atau sudah ditutup',
  session_ended: '[Camoufox] sesi telah ditutup',
});
