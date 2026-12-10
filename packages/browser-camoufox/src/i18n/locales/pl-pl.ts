import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** pl-PL */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Camoufox] Przeglądarka nie jest gotowa lub połączenie zostało przerwane',
  close_browser_timeout: '[Camoufox] Przekroczono czas zamykania przeglądarki',
  close_browser_failed:
    '[Camoufox] Zamknięcie nie powiodło się, wymuszone zakończenie: {{message}}',
  force_kill_browser:
    '[Camoufox] Proces Firefox został wymuszenie zakończony, pid={{pid}}',
  force_kill_failed: '[Camoufox] Wymuszone zakończenie nie powiodło się: {{message}}',
  close_context_timeout: '[Camoufox] Przekroczono czas zamykania Context',
  close_context_failed: '[Camoufox] Nie udało się zamknąć Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Nie udało się uruchomić Xvfb',
  xvfb_missing_command: '[Camoufox] Nie znaleziono {{command}}. Zainstaluj xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent musi być liczbą całkowitą >= 1',
  session_unknown: '[Camoufox] nieznana lub już zamknięta sesja',
  session_ended: '[Camoufox] sesja została zamknięta',
});
