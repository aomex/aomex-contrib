import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** mr-IN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] ब्राउझर तयार नाही किंवा कनेक्शन तुटले आहे',
  close_browser_timeout: '[Patchright] ब्राउझर बंद करताना वेळ संपली',
  close_browser_failed: '[Patchright] बंद करणे अयशस्वी, जबरदस्तीने थांबवले जात आहे: {{message}}',
  force_kill_browser: '[Patchright] Chromium प्रक्रिया जबरदस्तीने थांबवली pid={{pid}}',
  force_kill_failed: '[Patchright] जबरदस्तीने थांबवणे अयशस्वी: {{message}}',
  close_context_timeout: '[Patchright] Context बंद करताना वेळ संपली',
  close_context_failed: '[Patchright] Context बंद करणे अयशस्वी: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb सुरू करता आला नाही',
  xvfb_missing_command: '[Patchright] {{command}} सापडले नाही. xvfb स्थापित करा',
  max_concurrent_invalid: '[Patchright] maxConcurrent हा 1 किंवा त्याहून मोठा पूर्णांक असावा',
  session_unknown: '[Patchright] अज्ञात किंवा आधीच बंद केलेले सत्र',
  session_ended: '[Patchright] सत्र बंद झाले आहे',
});
