import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** kmr-IQ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Gerok amade nîne an girêdan qut bûye',
  close_browser_timeout: '[Patchright] Dema girtina gerokê qediya',
  close_browser_failed:
    '[Patchright] Girtin bi ser neket, bi zorê tê rawestandin: {{message}}',
  force_kill_browser:
    '[Patchright] Pêvajoya Chromium bi zorê hat rawestandin pid={{pid}}',
  force_kill_failed: '[Patchright] Rawestandina bi zorê bi ser neket: {{message}}',
  close_context_timeout: '[Patchright] Dema girtina Context qediya',
  close_context_failed: '[Patchright] Context nehat girtin: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb dest pê nekir',
  xvfb_missing_command: '[Patchright] {{command}} nehat dîtin. xvfb saz bikin',
  max_concurrent_invalid: '[Patchright] maxConcurrent divê hejmarek temam >= 1 be',
  session_unknown: '[Patchright] danişîna nenas an jî ya berê girtî',
  session_ended: '[Patchright] danişîn hatiye girtin',
});
