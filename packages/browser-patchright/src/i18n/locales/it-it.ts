import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** it-IT */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Patchright] Il browser non è pronto o la connessione si è interrotta',
  close_browser_timeout: '[Patchright] Timeout durante la chiusura del browser',
  close_browser_failed:
    '[Patchright] Chiusura non riuscita, terminazione forzata: {{message}}',
  force_kill_browser:
    '[Patchright] Processo Chromium terminato forzatamente, pid={{pid}}',
  force_kill_failed: '[Patchright] Terminazione forzata non riuscita: {{message}}',
  close_context_timeout: '[Patchright] Timeout durante la chiusura del Context',
  close_context_failed: '[Patchright] Chiusura del Context non riuscita: {{message}}',
  xvfb_start_failed: '[Patchright] Avvio di Xvfb non riuscito',
  xvfb_missing_command: '[Patchright] {{command}} non trovato. Installa xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent deve essere un intero >= 1',
  session_unknown: '[Patchright] sessione sconosciuta o già chiusa',
  session_ended: '[Patchright] la sessione è chiusa',
});
