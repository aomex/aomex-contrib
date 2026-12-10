import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ga-IE */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Níl an brabhsálaí réidh nó tá an nasc briste',
  close_browser_timeout: '[Camoufox] Cuireadh teorainn ama leis an mbrabhsálaí a dhúnadh',
  close_browser_failed:
    '[Camoufox] Theip ar dhúnadh, á mhúchadh go héigeantach: {{message}}',
  force_kill_browser: '[Camoufox] Múchadh próiseas Firefox go héigeantach, pid={{pid}}',
  force_kill_failed: '[Camoufox] Theip ar an múchadh éigeantach: {{message}}',
  close_context_timeout: '[Camoufox] Cuireadh teorainn ama le Context a dhúnadh',
  close_context_failed: '[Camoufox] Theip ar Context a dhúnadh: {{message}}',
  xvfb_start_failed: '[Camoufox] Theip ar Xvfb a thosú',
  xvfb_missing_command: '[Camoufox] Ní bhfuarthas {{command}}. Suiteáil xvfb',
  max_concurrent_invalid:
    '[Camoufox] Caithfidh maxConcurrent a bheith ina slánuimhir >= 1',
  session_unknown: '[Camoufox] seisiún anaithnid nó dúnta cheana',
  session_ended: '[Camoufox] tá an seisiún dúnta',
});
