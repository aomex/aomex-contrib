import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** fi-FI */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Selain ei ole valmis tai yhteys on katkennut',
  close_browser_timeout: '[Camoufox] Selaimen sulkeminen aikakatkaistiin',
  close_browser_failed:
    '[Camoufox] Sulkeminen epäonnistui, pakotetaan lopetus: {{message}}',
  force_kill_browser: '[Camoufox] Firefox-prosessi pakotettiin loppumaan, pid={{pid}}',
  force_kill_failed: '[Camoufox] Pakotettu lopetus epäonnistui: {{message}}',
  close_context_timeout: '[Camoufox] Contextin sulkeminen aikakatkaistiin',
  close_context_failed: '[Camoufox] Contextin sulkeminen epäonnistui: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb:n käynnistys epäonnistui',
  xvfb_missing_command: '[Camoufox] {{command}} ei löytynyt. Asenna xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent on oltava kokonaisluku >= 1',
  session_unknown: '[Camoufox] tuntematon tai jo suljettu istunto',
  session_ended: '[Camoufox] istunto on suljettu',
});
