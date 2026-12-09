import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ta-IN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] உலாவி தயாராக இல்லை அல்லது இணைப்பு துண்டிக்கப்பட்டது',
  close_browser_timeout: '[Patchright] உலாவியை மூடும்போது நேரம் முடிந்தது',
  close_browser_failed:
    '[Patchright] மூடுதல் தோல்வி, கட்டாயமாக நிறுத்தப்படுகிறது: {{message}}',
  force_kill_browser: '[Patchright] Chromium செயல்முறை கட்டாயமாக நிறுத்தப்பட்டது pid={{pid}}',
  force_kill_failed: '[Patchright] கட்டாய நிறுத்தம் தோல்வி: {{message}}',
  close_context_timeout: '[Patchright] Context மூடும்போது நேரம் முடிந்தது',
  close_context_failed: '[Patchright] Context மூடுதல் தோல்வி: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb தொடங்க முடியவில்லை',
  xvfb_missing_command: '[Patchright] {{command}} கிடைக்கவில்லை. xvfb நிறுவவும்',
  max_concurrent_invalid:
    '[Patchright] maxConcurrent 1 அல்லது அதற்கு மேற்பட்ட முழு எண்ணாக இருக்க வேண்டும்',
  session_unknown: '[Patchright] தெரியாத அல்லது ஏற்கனவே மூடப்பட்ட அமர்வு',
  session_ended: '[Patchright] அமர்வு மூடப்பட்டது',
});
