import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ga-IE */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Níl an brabhsálaí réidh nó tá an nasc briste',
  close_browser_timeout:
    '[Patchright] Cuireadh teorainn ama leis an mbrabhsálaí a dhúnadh',
  close_browser_failed:
    '[Patchright] Theip ar dhúnadh, á mhúchadh go héigeantach: {{message}}',
  force_kill_browser:
    '[Patchright] Múchadh próiseas Chromium go héigeantach, pid={{pid}}',
  force_kill_failed: '[Patchright] Theip ar an múchadh éigeantach: {{message}}',
  close_context_timeout: '[Patchright] Cuireadh teorainn ama le Context a dhúnadh',
  close_context_failed: '[Patchright] Theip ar Context a dhúnadh: {{message}}',
  xvfb_start_failed: '[Patchright] Theip ar Xvfb a thosú',
  xvfb_missing_command: '[Patchright] Ní bhfuarthas {{command}}. Suiteáil xvfb',
  max_concurrent_invalid:
    '[Patchright] Caithfidh maxConcurrent a bheith ina slánuimhir >= 1',
  session_unknown: '[Patchright] seisiún anaithnid nó dúnta cheana',
  session_ended: '[Patchright] tá an seisiún dúnta',
});
