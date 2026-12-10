import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** gl-ES */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] O navegador non está listo ou desconectouse',
  close_browser_timeout: '[Camoufox] Esgotouse o tempo ao pechar o navegador',
  close_browser_failed: '[Camoufox] Erro ao pechar, forzarase o peche: {{message}}',
  force_kill_browser: '[Camoufox] Proceso de Firefox pechado á forza, pid={{pid}}',
  force_kill_failed: '[Camoufox] Erro ao pechar á forza: {{message}}',
  close_context_timeout: '[Camoufox] Esgotouse o tempo ao pechar o Context',
  close_context_failed: '[Camoufox] Erro ao pechar o Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Non se puido iniciar Xvfb',
  xvfb_missing_command: '[Camoufox] Non se atopou {{command}}. Instale xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent debe ser un enteiro >= 1',
  session_unknown: '[Camoufox] sesión descoñecida ou xa pechada',
  session_ended: '[Camoufox] a sesión está pechada',
});
