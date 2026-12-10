import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** si-LK */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] බ්‍රවුසරය සූදානම් නැත හෝ සම්බන්ධතාවය විසන්ධි විය',
  close_browser_timeout: '[Camoufox] බ්‍රවුසරය වසන විට කාලය ඉකුත් විය',
  close_browser_failed: '[Camoufox] වැසීම අසාර්ථකයි, බලෙන් නවත්වයි: {{message}}',
  force_kill_browser: '[Camoufox] Firefox ක්‍රියාවලිය බලෙන් නැවැත්විණි pid={{pid}}',
  force_kill_failed: '[Camoufox] බලෙන් නැවැත්වීම අසාර්ථකයි: {{message}}',
  close_context_timeout: '[Camoufox] Context වසන විට කාලය ඉකුත් විය',
  close_context_failed: '[Camoufox] Context වැසීම අසාර්ථකයි: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb ආරම්භ කළ නොහැකි විය',
  xvfb_missing_command: '[Camoufox] {{command}} හමු නොවීය. xvfb ස්ථාපනය කරන්න',
  max_concurrent_invalid: '[Camoufox] maxConcurrent 1 හෝ වැඩි පූර්ණ සංඛ්‍යාවක් විය යුතුය',
  session_unknown: '[Camoufox] නොදන්නා හෝ දැනටමත් වසා ඇති සැසිය',
  session_ended: '[Camoufox] සැසිය වසා ඇත',
});
