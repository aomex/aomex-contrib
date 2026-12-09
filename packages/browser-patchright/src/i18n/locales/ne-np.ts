import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ne-NP */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] ब्राउजर तयार छैन वा जडान टुटेको छ',
  close_browser_timeout: '[Patchright] ब्राउजर बन्द गर्दा समय सकियो',
  close_browser_failed: '[Patchright] बन्द गर्न असफल, जबर्जस्ती बन्द गरिँदै: {{message}}',
  force_kill_browser: '[Patchright] Chromium प्रक्रिया जबर्जस्ती बन्द गरियो pid={{pid}}',
  force_kill_failed: '[Patchright] जबर्जस्ती बन्द गर्न असफल: {{message}}',
  close_context_timeout: '[Patchright] Context बन्द गर्दा समय सकियो',
  close_context_failed: '[Patchright] Context बन्द गर्न असफल: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb सुरु गर्न असफल',
  xvfb_missing_command: '[Patchright] {{command}} भेटिएन। xvfb इन्स्टल गर्नुहोस्',
  max_concurrent_invalid: '[Patchright] maxConcurrent 1 वा सोभन्दा ठूलो पूर्णाङ्क हुनुपर्छ',
  session_unknown: '[Patchright] अज्ञात वा पहिले नै बन्द सत्र',
  session_ended: '[Patchright] सत्र बन्द भइसक्यो',
});
