import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** de-DE */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Camoufox] Browser ist nicht bereit oder die Verbindung wurde getrennt',
  close_browser_timeout: '[Camoufox] Zeitüberschreitung beim Schließen des Browsers',
  close_browser_failed:
    '[Camoufox] Schließen fehlgeschlagen, erzwinge Beenden: {{message}}',
  force_kill_browser: '[Camoufox] Firefox-Prozess wurde erzwungen beendet, pid={{pid}}',
  force_kill_failed: '[Camoufox] Erzwungenes Beenden fehlgeschlagen: {{message}}',
  close_context_timeout: '[Camoufox] Zeitüberschreitung beim Schließen des Context',
  close_context_failed: '[Camoufox] Context konnte nicht geschlossen werden: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb konnte nicht gestartet werden',
  xvfb_missing_command:
    '[Camoufox] {{command}} wurde nicht gefunden. Installieren Sie xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent muss eine ganze Zahl >= 1 sein',
  session_unknown: '[Camoufox] unbekannte oder bereits geschlossene Sitzung',
  session_ended: '[Camoufox] Sitzung wurde geschlossen',
});
