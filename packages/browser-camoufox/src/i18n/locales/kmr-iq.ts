import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** kmr-IQ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Gerok amade nîne an girêdan qut bûye',
  close_browser_timeout: '[Camoufox] Dema girtina gerokê qediya',
  close_browser_failed:
    '[Camoufox] Girtin bi ser neket, bi zorê tê rawestandin: {{message}}',
  force_kill_browser: '[Camoufox] Pêvajoya Firefox bi zorê hat rawestandin pid={{pid}}',
  force_kill_failed: '[Camoufox] Rawestandina bi zorê bi ser neket: {{message}}',
  close_context_timeout: '[Camoufox] Dema girtina Context qediya',
  close_context_failed: '[Camoufox] Context nehat girtin: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb dest pê nekir',
  xvfb_missing_command: '[Camoufox] {{command}} nehat dîtin. xvfb saz bikin',
  max_concurrent_invalid: '[Camoufox] maxConcurrent divê hejmarek temam >= 1 be',
  session_unknown: '[Camoufox] danişîna nenas an jî ya berê girtî',
  session_ended: '[Camoufox] danişîn hatiye girtin',
});
