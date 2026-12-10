import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ml-IN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] ബ്രൗസർ തയ്യാറല്ല അല്ലെങ്കിൽ കണക്ഷൻ വിച്ഛേദിച്ചു',
  close_browser_timeout: '[Camoufox] ബ്രൗസർ അടയ്ക്കുമ്പോൾ സമയം കഴിഞ്ഞു',
  close_browser_failed: '[Camoufox] അടയ്ക്കൽ പരാജയപ്പെട്ടു, നിർബന്ധിച്ച് നിർത്തുന്നു: {{message}}',
  force_kill_browser: '[Camoufox] Firefox പ്രോസസ് നിർബന്ധിച്ച് നിർത്തി pid={{pid}}',
  force_kill_failed: '[Camoufox] നിർബന്ധിത നിർത്തൽ പരാജയപ്പെട്ടു: {{message}}',
  close_context_timeout: '[Camoufox] Context അടയ്ക്കുമ്പോൾ സമയം കഴിഞ്ഞു',
  close_context_failed: '[Camoufox] Context അടയ്ക്കൽ പരാജയപ്പെട്ടു: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb ആരംഭിക്കാനായില്ല',
  xvfb_missing_command: '[Camoufox] {{command}} കണ്ടെത്തിയില്ല. xvfb ഇൻസ്റ്റാൾ ചെയ്യുക',
  max_concurrent_invalid:
    '[Camoufox] maxConcurrent 1 അല്ലെങ്കിൽ അതിലധികം ഒരു പൂർണ്ണസംഖ്യയായിരിക്കണം',
  session_unknown: '[Camoufox] അജ്ഞാതമായ അല്ലെങ്കിൽ ഇതിനകം അടച്ച സെഷൻ',
  session_ended: '[Camoufox] സെഷൻ അടച്ചു',
});
