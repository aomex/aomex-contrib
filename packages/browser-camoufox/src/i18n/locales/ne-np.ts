import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ne-NP */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] ब्राउजर तयार छैन वा जडान टुटेको छ',
  close_browser_timeout: '[Camoufox] ब्राउजर बन्द गर्दा समय सकियो',
  close_browser_failed: '[Camoufox] बन्द गर्न असफल, जबर्जस्ती बन्द गरिँदै: {{message}}',
  force_kill_browser: '[Camoufox] Firefox प्रक्रिया जबर्जस्ती बन्द गरियो pid={{pid}}',
  force_kill_failed: '[Camoufox] जबर्जस्ती बन्द गर्न असफल: {{message}}',
  close_context_timeout: '[Camoufox] Context बन्द गर्दा समय सकियो',
  close_context_failed: '[Camoufox] Context बन्द गर्न असफल: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb सुरु गर्न असफल',
  xvfb_missing_command: '[Camoufox] {{command}} भेटिएन। xvfb इन्स्टल गर्नुहोस्',
  max_concurrent_invalid: '[Camoufox] maxConcurrent 1 वा सोभन्दा ठूलो पूर्णाङ्क हुनुपर्छ',
  session_unknown: '[Camoufox] अज्ञात वा पहिले नै बन्द सत्र',
  session_ended: '[Camoufox] सत्र बन्द भइसक्यो',
});
