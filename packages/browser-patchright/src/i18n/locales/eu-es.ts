import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** eu-ES */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Nabigatzailea ez dago prest edo deskonektatu egin da',
  close_browser_timeout: '[Patchright] Denbora agortu da nabigatzailea ixtean',
  close_browser_failed:
    '[Patchright] Ezin izan da itxi, behartutako amaiera: {{message}}',
  force_kill_browser: '[Patchright] Chromium prozesua behartuta amaitu da, pid={{pid}}',
  force_kill_failed: '[Patchright] Behartutako amaierak huts egin du: {{message}}',
  close_context_timeout: '[Patchright] Denbora agortu da Context ixtean',
  close_context_failed: '[Patchright] Ezin izan da Context itxi: {{message}}',
  xvfb_start_failed: '[Patchright] Ezin izan da Xvfb abiarazi',
  xvfb_missing_command: '[Patchright] {{command}} ez da aurkitu. Instalatu xvfb',
  max_concurrent_invalid:
    '[Patchright] maxConcurrent >= 1 den zenbaki oso bat izan behar da',
  session_unknown: '[Patchright] saio ezezaguna edo dagoeneko itxia',
  session_ended: '[Patchright] saioa itxita dago',
});
