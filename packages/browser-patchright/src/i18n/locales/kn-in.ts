import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** kn-IN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] ಬ್ರೌಸರ್ ಸಿದ್ಧವಾಗಿಲ್ಲ ಅಥವಾ ಸಂಪರ್ಕ ಕಡಿತವಾಗಿದೆ',
  close_browser_timeout: '[Patchright] ಬ್ರೌಸರ್ ಮುಚ್ಚುವಾಗ ಸಮಯ ಮೀರಿದೆ',
  close_browser_failed: '[Patchright] ಮುಚ್ಚಲು ವಿಫಲ, ಬಲವಂತವಾಗಿ ನಿಲ್ಲಿಸಲಾಗುತ್ತಿದೆ: {{message}}',
  force_kill_browser: '[Patchright] Chromium ಪ್ರಕ್ರಿಯೆಯನ್ನು ಬಲವಂತವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ pid={{pid}}',
  force_kill_failed: '[Patchright] ಬಲವಂತವಾಗಿ ನಿಲ್ಲಿಸುವುದು ವಿಫಲವಾಗಿದೆ: {{message}}',
  close_context_timeout: '[Patchright] Context ಮುಚ್ಚುವಾಗ ಸಮಯ ಮೀರಿದೆ',
  close_context_failed: '[Patchright] Context ಮುಚ್ಚಲು ವಿಫಲ: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb ಪ್ರಾರಂಭಿಸಲು ವಿಫಲವಾಗಿದೆ',
  xvfb_missing_command: '[Patchright] {{command}} ಸಿಗಲಿಲ್ಲ. xvfb ಅನ್ನು ಸ್ಥಾಪಿಸಿ',
  max_concurrent_invalid: '[Patchright] maxConcurrent 1 ಅಥವಾ ಹೆಚ್ಚಿನ ಪೂರ್ಣಾಂಕವಾಗಿರಬೇಕು',
  session_unknown: '[Patchright] ಅಜ್ಞಾತ ಅಥವಾ ಈಗಾಗಲೇ ಮುಚ್ಚಿದ ಸೆಷನ್',
  session_ended: '[Patchright] ಸೆಷನ್ ಮುಚ್ಚಲಾಗಿದೆ',
});
