import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** sl-SI */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Brskalnik ni pripravljen ali je povezava prekinjena',
  close_browser_timeout: '[Patchright] Čas za zapiranje brskalnika je potekel',
  close_browser_failed:
    '[Patchright] Zapiranje ni uspelo, vsiljena zaustavitev: {{message}}',
  force_kill_browser:
    '[Patchright] Proces Chromium je bil vsiljeno ustavljen, pid={{pid}}',
  force_kill_failed: '[Patchright] Vsiljena zaustavitev ni uspela: {{message}}',
  close_context_timeout: '[Patchright] Čas za zapiranje Context je potekel',
  close_context_failed: '[Patchright] Contexta ni bilo mogoče zapreti: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb ni bilo mogoče zagnati',
  xvfb_missing_command: '[Patchright] {{command}} ni bil najden. Namestite xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent mora biti celo število >= 1',
  session_unknown: '[Patchright] neznana ali že zaprta seja',
  session_ended: '[Patchright] seja je zaprta',
});
