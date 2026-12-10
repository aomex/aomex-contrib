import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** et-EE */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Brauser ei ole valmis või ühendus katkes',
  close_browser_timeout: '[Camoufox] Brauseri sulgemine aegus',
  close_browser_failed:
    '[Camoufox] Sulgemine ebaõnnestus, sunnitud lõpetamine: {{message}}',
  force_kill_browser: '[Camoufox] Firefoxi protsess sundlõpetati, pid={{pid}}',
  force_kill_failed: '[Camoufox] Sundlõpetamine ebaõnnestus: {{message}}',
  close_context_timeout: '[Camoufox] Contexti sulgemine aegus',
  close_context_failed: '[Camoufox] Contexti sulgemine ebaõnnestus: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb käivitamine ebaõnnestus',
  xvfb_missing_command: '[Camoufox] {{command}} ei leitud. Paigaldage xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent peab olema täisarv >= 1',
  session_unknown: '[Camoufox] tundmatu või juba suletud seanss',
  session_ended: '[Camoufox] seanss on suletud',
});
