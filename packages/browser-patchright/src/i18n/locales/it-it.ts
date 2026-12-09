import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** it-IT */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Patchright] Il browser non è pronto o la connessione si è interrotta',
  close_browser_timeout: 'Timeout durante la chiusura del browser',
  close_browser_failed:
    '[Patchright] Chiusura non riuscita, terminazione forzata: {{message}}',
  force_kill_browser:
    '[Patchright] Processo Chromium terminato forzatamente, pid={{pid}}',
  force_kill_failed: '[Patchright] Terminazione forzata non riuscita: {{message}}',
  close_context_timeout: 'Timeout durante la chiusura del Context',
  close_context_failed: '[Patchright] Chiusura del Context non riuscita: {{message}}',
  xvfb_exited: 'Xvfb terminato, code={{code}}',
  xvfb_start_failed: 'Avvio di Xvfb non riuscito',
  max_concurrent_invalid: 'maxConcurrent deve essere un intero >= 1',
});
