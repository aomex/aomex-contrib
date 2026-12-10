import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** hu-HU */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] A böngésző nem áll készen, vagy a kapcsolat megszakadt',
  close_browser_timeout: '[Camoufox] Időtúllépés a böngésző bezárásakor',
  close_browser_failed:
    '[Camoufox] A bezárás sikertelen, kényszerített leállítás: {{message}}',
  force_kill_browser: '[Camoufox] A Firefox folyamat kényszerítve leállt, pid={{pid}}',
  force_kill_failed: '[Camoufox] A kényszerített leállítás sikertelen: {{message}}',
  close_context_timeout: '[Camoufox] Időtúllépés a Context bezárásakor',
  close_context_failed: '[Camoufox] A Context bezárása sikertelen: {{message}}',
  xvfb_start_failed: '[Camoufox] Az Xvfb indítása sikertelen',
  xvfb_missing_command:
    '[Camoufox] A {{command}} nem található. Telepítse az xvfb csomagot',
  max_concurrent_invalid: '[Camoufox] A maxConcurrent értéke >= 1 egész szám kell legyen',
  session_unknown: '[Camoufox] ismeretlen vagy már lezárt munkamenet',
  session_ended: '[Camoufox] a munkamenet le van zárva',
});
