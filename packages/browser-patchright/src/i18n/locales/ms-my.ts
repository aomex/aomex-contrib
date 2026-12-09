import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ms-MY */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Pelayar belum sedia atau sambungan terputus',
  close_browser_timeout: '[Patchright] Masa tamat semasa menutup pelayar',
  close_browser_failed:
    '[Patchright] Gagal menutup, menghentikan secara paksa: {{message}}',
  force_kill_browser: '[Patchright] Proses Chromium dihentikan secara paksa pid={{pid}}',
  force_kill_failed: '[Patchright] Penghentian paksa gagal: {{message}}',
  close_context_timeout: '[Patchright] Masa tamat semasa menutup Context',
  close_context_failed: '[Patchright] Gagal menutup Context: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb gagal dimulakan',
  xvfb_missing_command: '[Patchright] {{command}} tidak dijumpai. Pasang xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent mestilah integer >= 1',
  session_unknown: '[Patchright] sesi tidak diketahui atau sudah ditutup',
  session_ended: '[Patchright] sesi telah ditutup',
});
