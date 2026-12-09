import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** hi-IN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] ब्राउज़र तैयार नहीं है या कनेक्शन टूट गया है',
  close_browser_timeout: '[Patchright] ब्राउज़र बंद करते समय समय समाप्त',
  close_browser_failed:
    '[Patchright] बंद करना विफल, ज़बरदस्ती बंद किया जा रहा है: {{message}}',
  force_kill_browser: '[Patchright] Chromium प्रक्रिया ज़बरदस्ती बंद की गई pid={{pid}}',
  force_kill_failed: '[Patchright] ज़बरदस्ती बंद करना विफल: {{message}}',
  close_context_timeout: '[Patchright] Context बंद करते समय समय समाप्त',
  close_context_failed: '[Patchright] Context बंद करना विफल: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb शुरू नहीं हो सका',
  xvfb_missing_command: '[Patchright] {{command}} नहीं मिला। xvfb इंस्टॉल करें',
  max_concurrent_invalid: '[Patchright] maxConcurrent 1 या उससे बड़ा पूर्णांक होना चाहिए',
  session_unknown: '[Patchright] अज्ञात या पहले से बंद सत्र',
  session_ended: '[Patchright] सत्र बंद हो चुका है',
});
