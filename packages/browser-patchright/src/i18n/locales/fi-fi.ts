import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** fi-FI */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Selain ei ole valmis tai yhteys on katkennut',
  close_browser_timeout: '[Patchright] Selaimen sulkeminen aikakatkaistiin',
  close_browser_failed:
    '[Patchright] Sulkeminen epäonnistui, pakotetaan lopetus: {{message}}',
  force_kill_browser: '[Patchright] Chromium-prosessi pakotettiin loppumaan, pid={{pid}}',
  force_kill_failed: '[Patchright] Pakotettu lopetus epäonnistui: {{message}}',
  close_context_timeout: '[Patchright] Contextin sulkeminen aikakatkaistiin',
  close_context_failed: '[Patchright] Contextin sulkeminen epäonnistui: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb:n käynnistys epäonnistui',
  xvfb_missing_command: '[Patchright] {{command}} ei löytynyt. Asenna xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent on oltava kokonaisluku >= 1',
  session_unknown: '[Patchright] tuntematon tai jo suljettu istunto',
  session_ended: '[Patchright] istunto on suljettu',
});
