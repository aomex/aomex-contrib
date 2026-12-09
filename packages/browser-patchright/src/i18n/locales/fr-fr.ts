import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** fr-FR */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Le navigateur n’est pas prêt ou a été déconnecté',
  close_browser_timeout: '[Patchright] Délai dépassé lors de la fermeture du navigateur',
  close_browser_failed: '[Patchright] Échec de la fermeture, arrêt forcé : {{message}}',
  force_kill_browser: '[Patchright] Processus Chromium arrêté de force, pid={{pid}}',
  force_kill_failed: '[Patchright] Échec de l’arrêt forcé : {{message}}',
  close_context_timeout: '[Patchright] Délai dépassé lors de la fermeture du Context',
  close_context_failed: '[Patchright] Échec de la fermeture du Context : {{message}}',
  xvfb_start_failed: '[Patchright] Échec du démarrage de Xvfb',
  xvfb_missing_command: '[Patchright] {{command}} est introuvable. Installez xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent doit être un entier >= 1',
  session_unknown: '[Patchright] session inconnue ou déjà fermée',
  session_ended: '[Patchright] la session est fermée',
});
