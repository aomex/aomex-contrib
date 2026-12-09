import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** et-EE */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Brauser ei ole valmis või ühendus katkes',
  close_browser_timeout: '[Patchright] Brauseri sulgemine aegus',
  close_browser_failed:
    '[Patchright] Sulgemine ebaõnnestus, sunnitud lõpetamine: {{message}}',
  force_kill_browser: '[Patchright] Chromiumi protsess sundlõpetati, pid={{pid}}',
  force_kill_failed: '[Patchright] Sundlõpetamine ebaõnnestus: {{message}}',
  close_context_timeout: '[Patchright] Contexti sulgemine aegus',
  close_context_failed: '[Patchright] Contexti sulgemine ebaõnnestus: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb käivitamine ebaõnnestus',
  xvfb_missing_command: '[Patchright] {{command}} ei leitud. Paigaldage xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent peab olema täisarv >= 1',
  session_unknown: '[Patchright] tundmatu või juba suletud seanss',
  session_ended: '[Patchright] seanss on suletud',
});
