import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** is-IS */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Vafrinn er ekki tilbúinn eða tengingin rofnaði',
  close_browser_timeout: '[Camoufox] Tími rann út við að loka vafranum',
  close_browser_failed: '[Camoufox] Lokun mistókst, þvinguð stöðvun: {{message}}',
  force_kill_browser: '[Camoufox] Firefox-ferli var stöðvað nauðungarlega, pid={{pid}}',
  force_kill_failed: '[Camoufox] Þvinguð stöðvun mistókst: {{message}}',
  close_context_timeout: '[Camoufox] Tími rann út við að loka Context',
  close_context_failed: '[Camoufox] Tókst ekki að loka Context: {{message}}',
  xvfb_start_failed: '[Camoufox] Ekki tókst að ræsa Xvfb',
  xvfb_missing_command: '[Camoufox] {{command}} fannst ekki. Settu upp xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent verður að vera heiltala >= 1',
  session_unknown: '[Camoufox] óþekkt eða þegar lokuð lota',
  session_ended: '[Camoufox] lotunni hefur verið lokað',
});
