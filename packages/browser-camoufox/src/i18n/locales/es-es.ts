import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** es-ES */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] El navegador no está listo o se ha desconectado',
  close_browser_timeout: '[Camoufox] Tiempo de espera agotado al cerrar el navegador',
  close_browser_failed: '[Camoufox] Error al cerrar, se forzará el cierre: {{message}}',
  force_kill_browser: '[Camoufox] Proceso de Firefox terminado forzosamente, pid={{pid}}',
  force_kill_failed: '[Camoufox] Error al terminar forzosamente: {{message}}',
  close_context_timeout: '[Camoufox] Tiempo de espera agotado al cerrar el Context',
  close_context_failed: '[Camoufox] Error al cerrar el Context: {{message}}',
  xvfb_start_failed: '[Camoufox] No se pudo iniciar Xvfb',
  xvfb_missing_command: '[Camoufox] No se encontró {{command}}. Instale xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent debe ser un entero >= 1',
  session_unknown: '[Camoufox] sesión desconocida o ya cerrada',
  session_ended: '[Camoufox] la sesión ya está cerrada',
});
