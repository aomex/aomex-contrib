import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ca-ES */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] El navegador no està a punt o s’ha desconnectat',
  close_browser_timeout: '[Patchright] S’ha esgotat el temps en tancar el navegador',
  close_browser_failed: '[Patchright] No s’ha pogut tancar, aturada forçada: {{message}}',
  force_kill_browser: '[Patchright] Procés de Chromium aturat forçadament, pid={{pid}}',
  force_kill_failed: '[Patchright] L’aturada forçada ha fallat: {{message}}',
  close_context_timeout: '[Patchright] S’ha esgotat el temps en tancar el Context',
  close_context_failed: '[Patchright] No s’ha pogut tancar el Context: {{message}}',
  xvfb_start_failed: '[Patchright] No s’ha pogut iniciar Xvfb',
  xvfb_missing_command: '[Patchright] No s’ha trobat {{command}}. Instal·leu xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent ha de ser un enter >= 1',
  session_unknown: '[Patchright] sessió desconeguda o ja tancada',
  session_ended: '[Patchright] la sessió ja està tancada',
});
