import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** hu-HU */
export default I18n.satisfies(zh).define({
  browser_not_ready:
    '[Patchright] A böngésző nem áll készen, vagy a kapcsolat megszakadt',
  close_browser_timeout: '[Patchright] Időtúllépés a böngésző bezárásakor',
  close_browser_failed:
    '[Patchright] A bezárás sikertelen, kényszerített leállítás: {{message}}',
  force_kill_browser: '[Patchright] A Chromium folyamat kényszerítve leállt, pid={{pid}}',
  force_kill_failed: '[Patchright] A kényszerített leállítás sikertelen: {{message}}',
  close_context_timeout: '[Patchright] Időtúllépés a Context bezárásakor',
  close_context_failed: '[Patchright] A Context bezárása sikertelen: {{message}}',
  xvfb_start_failed: '[Patchright] Az Xvfb indítása sikertelen',
  xvfb_missing_command:
    '[Patchright] A {{command}} nem található. Telepítse az xvfb csomagot',
  max_concurrent_invalid:
    '[Patchright] A maxConcurrent értéke >= 1 egész szám kell legyen',
  session_unknown: '[Patchright] ismeretlen vagy már lezárt munkamenet',
  session_ended: '[Patchright] a munkamenet le van zárva',
});
