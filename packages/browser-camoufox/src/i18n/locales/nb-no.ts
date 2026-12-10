import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** nb-NO */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Nettleseren er ikke klar eller tilkoblingen er brutt',
  close_browser_timeout: '[Camoufox] Tidsavbrudd ved lukking av nettleseren',
  close_browser_failed: '[Camoufox] Lukking mislyktes, tvungen avslutning: {{message}}',
  force_kill_browser: '[Camoufox] Firefox-prosessen ble tvangs avsluttet, pid={{pid}}',
  force_kill_failed: '[Camoufox] Tvungen avslutning mislyktes: {{message}}',
  close_context_timeout: '[Camoufox] Tidsavbrudd ved lukking av Context',
  close_context_failed: '[Camoufox] Kunne ikke lukke Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Kunne ikke starte Xvfb',
  xvfb_missing_command: '[Camoufox] Fant ikke {{command}}. Installer xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent må være et heltall >= 1',
  session_unknown: '[Camoufox] ukjent eller allerede lukket økt',
  session_ended: '[Camoufox] økten er lukket',
});
