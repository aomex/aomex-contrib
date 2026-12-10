import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** fr-FR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Le navigateur n’est pas prêt ou a été déconnecté',
  close_browser_timeout: '[Camoufox] Délai dépassé lors de la fermeture du navigateur',
  close_browser_failed: '[Camoufox] Échec de la fermeture, arrêt forcé : {{message}}',
  force_kill_browser: '[Camoufox] Processus Firefox arrêté de force, pid={{pid}}',
  force_kill_failed: '[Camoufox] Échec de l’arrêt forcé : {{message}}',
  close_context_timeout: '[Camoufox] Délai dépassé lors de la fermeture du Context',
  close_context_failed: '[Camoufox] Échec de la fermeture du Context : {{message}}',
  xvfb_start_failed: '[Camoufox] Échec du démarrage de Xvfb',
  xvfb_missing_command: '[Camoufox] {{command}} est introuvable. Installez xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent doit être un entier >= 1',
  session_unknown: '[Camoufox] session inconnue ou déjà fermée',
  session_ended: '[Camoufox] la session est fermée',
});
