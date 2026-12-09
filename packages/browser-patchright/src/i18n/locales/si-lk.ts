import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** si-LK */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] බ්‍රවුසරය සූදානම් නැත හෝ සම්බන්ධතාවය විසන්ධි විය',
  close_browser_timeout: '[Patchright] බ්‍රවුසරය වසන විට කාලය ඉකුත් විය',
  close_browser_failed: '[Patchright] වැසීම අසාර්ථකයි, බලෙන් නවත්වයි: {{message}}',
  force_kill_browser: '[Patchright] Chromium ක්‍රියාවලිය බලෙන් නැවැත්විණි pid={{pid}}',
  force_kill_failed: '[Patchright] බලෙන් නැවැත්වීම අසාර්ථකයි: {{message}}',
  close_context_timeout: '[Patchright] Context වසන විට කාලය ඉකුත් විය',
  close_context_failed: '[Patchright] Context වැසීම අසාර්ථකයි: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb ආරම්භ කළ නොහැකි විය',
  xvfb_missing_command: '[Patchright] {{command}} හමු නොවීය. xvfb ස්ථාපනය කරන්න',
  max_concurrent_invalid: '[Patchright] maxConcurrent 1 හෝ වැඩි පූර්ණ සංඛ්‍යාවක් විය යුතුය',
  session_unknown: '[Patchright] නොදන්නා හෝ දැනටමත් වසා ඇති සැසිය',
  session_ended: '[Patchright] සැසිය වසා ඇත',
});
