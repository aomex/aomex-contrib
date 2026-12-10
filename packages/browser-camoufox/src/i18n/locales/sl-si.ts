import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** sl-SI */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Brskalnik ni pripravljen ali je povezava prekinjena',
  close_browser_timeout: '[Camoufox] Čas za zapiranje brskalnika je potekel',
  close_browser_failed:
    '[Camoufox] Zapiranje ni uspelo, vsiljena zaustavitev: {{message}}',
  force_kill_browser: '[Camoufox] Proces Firefox je bil vsiljeno ustavljen, pid={{pid}}',
  force_kill_failed: '[Camoufox] Vsiljena zaustavitev ni uspela: {{message}}',
  close_context_timeout: '[Camoufox] Čas za zapiranje Context je potekel',
  close_context_failed: '[Camoufox] Contexta ni bilo mogoče zapreti: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb ni bilo mogoče zagnati',
  xvfb_missing_command: '[Camoufox] {{command}} ni bil najden. Namestite xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent mora biti celo število >= 1',
  session_unknown: '[Camoufox] neznana ali že zaprta seja',
  session_ended: '[Camoufox] seja je zaprta',
});
