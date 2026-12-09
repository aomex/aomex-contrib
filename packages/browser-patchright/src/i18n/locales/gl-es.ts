import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** gl-ES */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] O navegador non está listo ou desconectouse',
  close_browser_timeout: '[Patchright] Esgotouse o tempo ao pechar o navegador',
  close_browser_failed: '[Patchright] Erro ao pechar, forzarase o peche: {{message}}',
  force_kill_browser: '[Patchright] Proceso de Chromium pechado á forza, pid={{pid}}',
  force_kill_failed: '[Patchright] Erro ao pechar á forza: {{message}}',
  close_context_timeout: '[Patchright] Esgotouse o tempo ao pechar o Context',
  close_context_failed: '[Patchright] Erro ao pechar o Context: {{message}}',
  xvfb_start_failed: '[Patchright] Non se puido iniciar Xvfb',
  xvfb_missing_command: '[Patchright] Non se atopou {{command}}. Instale xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent debe ser un enteiro >= 1',
  session_unknown: '[Patchright] sesión descoñecida ou xa pechada',
  session_ended: '[Patchright] a sesión está pechada',
});
