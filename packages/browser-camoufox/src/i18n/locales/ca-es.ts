import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ca-ES */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] El navegador no està a punt o s’ha desconnectat',
  close_browser_timeout: '[Camoufox] S’ha esgotat el temps en tancar el navegador',
  close_browser_failed: '[Camoufox] No s’ha pogut tancar, aturada forçada: {{message}}',
  force_kill_browser: '[Camoufox] Procés de Firefox aturat forçadament, pid={{pid}}',
  force_kill_failed: '[Camoufox] L’aturada forçada ha fallat: {{message}}',
  close_context_timeout: '[Camoufox] S’ha esgotat el temps en tancar el Context',
  close_context_failed: '[Camoufox] No s’ha pogut tancar el Context: {{message}}',
  xvfb_start_failed: '[Camoufox] No s’ha pogut iniciar Xvfb',
  xvfb_missing_command: '[Camoufox] No s’ha trobat {{command}}. Instal·leu xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent ha de ser un enter >= 1',
  session_unknown: '[Camoufox] sessió desconeguda o ja tancada',
  session_ended: '[Camoufox] la sessió ja està tancada',
});
