import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** pl-PL */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Patchright] Przeglądarka nie jest gotowa lub połączenie zostało przerwane',
  close_browser_timeout: '[Patchright] Przekroczono czas zamykania przeglądarki',
  close_browser_failed:
    '[Patchright] Zamknięcie nie powiodło się, wymuszone zakończenie: {{message}}',
  force_kill_browser:
    '[Patchright] Proces Chromium został wymuszenie zakończony, pid={{pid}}',
  force_kill_failed: '[Patchright] Wymuszone zakończenie nie powiodło się: {{message}}',
  close_context_timeout: '[Patchright] Przekroczono czas zamykania Context',
  close_context_failed: '[Patchright] Nie udało się zamknąć Context: {{message}}',
  xvfb_start_failed: '[Patchright] Nie udało się uruchomić Xvfb',
  xvfb_missing_command: '[Patchright] Nie znaleziono {{command}}. Zainstaluj xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent musi być liczbą całkowitą >= 1',
  session_unknown: '[Patchright] nieznana lub już zamknięta sesja',
  session_ended: '[Patchright] sesja została zamknięta',
});
