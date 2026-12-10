import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** eu-ES */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Nabigatzailea ez dago prest edo deskonektatu egin da',
  close_browser_timeout: '[Camoufox] Denbora agortu da nabigatzailea ixtean',
  close_browser_failed: '[Camoufox] Ezin izan da itxi, behartutako amaiera: {{message}}',
  force_kill_browser: '[Camoufox] Firefox prozesua behartuta amaitu da, pid={{pid}}',
  force_kill_failed: '[Camoufox] Behartutako amaierak huts egin du: {{message}}',
  close_context_timeout: '[Camoufox] Denbora agortu da Context ixtean',
  close_context_failed: '[Camoufox] Ezin izan da Context itxi: {{message}}',
  xvfb_start_failed: '[Camoufox] Ezin izan da Xvfb abiarazi',
  xvfb_missing_command: '[Camoufox] {{command}} ez da aurkitu. Instalatu xvfb',
  max_concurrent_invalid:
    '[Camoufox] maxConcurrent >= 1 den zenbaki oso bat izan behar da',
  session_unknown: '[Camoufox] saio ezezaguna edo dagoeneko itxia',
  session_ended: '[Camoufox] saioa itxita dago',
});
