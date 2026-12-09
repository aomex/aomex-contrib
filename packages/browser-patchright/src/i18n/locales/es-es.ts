import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** es-ES */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] El navegador no está listo o se ha desconectado',
  close_browser_timeout: '[Patchright] Tiempo de espera agotado al cerrar el navegador',
  close_browser_failed: '[Patchright] Error al cerrar, se forzará el cierre: {{message}}',
  force_kill_browser:
    '[Patchright] Proceso de Chromium terminado forzosamente, pid={{pid}}',
  force_kill_failed: '[Patchright] Error al terminar forzosamente: {{message}}',
  close_context_timeout: '[Patchright] Tiempo de espera agotado al cerrar el Context',
  close_context_failed: '[Patchright] Error al cerrar el Context: {{message}}',
  xvfb_start_failed: '[Patchright] No se pudo iniciar Xvfb',
  xvfb_missing_command: '[Patchright] No se encontró {{command}}. Instale xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent debe ser un entero >= 1',
  session_unknown: '[Patchright] sesión desconocida o ya cerrada',
  session_ended: '[Patchright] la sesión ya está cerrada',
});
