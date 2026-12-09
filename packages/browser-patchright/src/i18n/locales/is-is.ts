import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** is-IS */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Vafrinn er ekki tilbúinn eða tengingin rofnaði',
  close_browser_timeout: '[Patchright] Tími rann út við að loka vafranum',
  close_browser_failed: '[Patchright] Lokun mistókst, þvinguð stöðvun: {{message}}',
  force_kill_browser:
    '[Patchright] Chromium-ferli var stöðvað nauðungarlega, pid={{pid}}',
  force_kill_failed: '[Patchright] Þvinguð stöðvun mistókst: {{message}}',
  close_context_timeout: '[Patchright] Tími rann út við að loka Context',
  close_context_failed: '[Patchright] Tókst ekki að loka Context: {{message}}',
  xvfb_start_failed: '[Patchright] Ekki tókst að ræsa Xvfb',
  xvfb_missing_command: '[Patchright] {{command}} fannst ekki. Settu upp xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent verður að vera heiltala >= 1',
  session_unknown: '[Patchright] óþekkt eða þegar lokuð lota',
  session_ended: '[Patchright] lotunni hefur verið lokað',
});
