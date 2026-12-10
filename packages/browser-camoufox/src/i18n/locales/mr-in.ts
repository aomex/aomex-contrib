import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** mr-IN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] ब्राउझर तयार नाही किंवा कनेक्शन तुटले आहे',
  close_browser_timeout: '[Camoufox] ब्राउझर बंद करताना वेळ संपली',
  close_browser_failed: '[Camoufox] बंद करणे अयशस्वी, जबरदस्तीने थांबवले जात आहे: {{message}}',
  force_kill_browser: '[Camoufox] Firefox प्रक्रिया जबरदस्तीने थांबवली pid={{pid}}',
  force_kill_failed: '[Camoufox] जबरदस्तीने थांबवणे अयशस्वी: {{message}}',
  close_context_timeout: '[Camoufox] Context बंद करताना वेळ संपली',
  close_context_failed: '[Camoufox] Context बंद करणे अयशस्वी: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb सुरू करता आला नाही',
  xvfb_missing_command: '[Camoufox] {{command}} सापडले नाही. xvfb स्थापित करा',
  max_concurrent_invalid: '[Camoufox] maxConcurrent हा 1 किंवा त्याहून मोठा पूर्णांक असावा',
  session_unknown: '[Camoufox] अज्ञात किंवा आधीच बंद केलेले सत्र',
  session_ended: '[Camoufox] सत्र बंद झाले आहे',
});
