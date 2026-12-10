import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** it-IT */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Camoufox] Il browser non è pronto o la connessione si è interrotta',
  close_browser_timeout: '[Camoufox] Timeout durante la chiusura del browser',
  close_browser_failed:
    '[Camoufox] Chiusura non riuscita, terminazione forzata: {{message}}',
  force_kill_browser: '[Camoufox] Processo Firefox terminato forzatamente, pid={{pid}}',
  force_kill_failed: '[Camoufox] Terminazione forzata non riuscita: {{message}}',
  close_context_timeout: '[Camoufox] Timeout durante la chiusura del Context',
  close_context_failed: '[Camoufox] Chiusura del Context non riuscita: {{message}}',
  xvfb_start_failed: '[Camoufox] Avvio di Xvfb non riuscito',
  xvfb_missing_command: '[Camoufox] {{command}} non trovato. Installa xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent deve essere un intero >= 1',
  session_unknown: '[Camoufox] sessione sconosciuta o già chiusa',
  session_ended: '[Camoufox] la sessione è chiusa',
});
