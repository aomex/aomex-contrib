import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** kn-IN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] ಬ್ರೌಸರ್ ಸಿದ್ಧವಾಗಿಲ್ಲ ಅಥವಾ ಸಂಪರ್ಕ ಕಡಿತವಾಗಿದೆ',
  close_browser_timeout: '[Camoufox] ಬ್ರೌಸರ್ ಮುಚ್ಚುವಾಗ ಸಮಯ ಮೀರಿದೆ',
  close_browser_failed: '[Camoufox] ಮುಚ್ಚಲು ವಿಫಲ, ಬಲವಂತವಾಗಿ ನಿಲ್ಲಿಸಲಾಗುತ್ತಿದೆ: {{message}}',
  force_kill_browser: '[Camoufox] Firefox ಪ್ರಕ್ರಿಯೆಯನ್ನು ಬಲವಂತವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ pid={{pid}}',
  force_kill_failed: '[Camoufox] ಬಲವಂತವಾಗಿ ನಿಲ್ಲಿಸುವುದು ವಿಫಲವಾಗಿದೆ: {{message}}',
  close_context_timeout: '[Camoufox] Context ಮುಚ್ಚುವಾಗ ಸಮಯ ಮೀರಿದೆ',
  close_context_failed: '[Camoufox] Context ಮುಚ್ಚಲು ವಿಫಲ: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb ಪ್ರಾರಂಭಿಸಲು ವಿಫಲವಾಗಿದೆ',
  xvfb_missing_command: '[Camoufox] {{command}} ಸಿಗಲಿಲ್ಲ. xvfb ಅನ್ನು ಸ್ಥಾಪಿಸಿ',
  max_concurrent_invalid: '[Camoufox] maxConcurrent 1 ಅಥವಾ ಹೆಚ್ಚಿನ ಪೂರ್ಣಾಂಕವಾಗಿರಬೇಕು',
  session_unknown: '[Camoufox] ಅಜ್ಞಾತ ಅಥವಾ ಈಗಾಗಲೇ ಮುಚ್ಚಿದ ಸೆಷನ್',
  session_ended: '[Camoufox] ಸೆಷನ್ ಮುಚ್ಚಲಾಗಿದೆ',
});
