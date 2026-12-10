import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ta-IN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] உலாவி தயாராக இல்லை அல்லது இணைப்பு துண்டிக்கப்பட்டது',
  close_browser_timeout: '[Camoufox] உலாவியை மூடும்போது நேரம் முடிந்தது',
  close_browser_failed: '[Camoufox] மூடுதல் தோல்வி, கட்டாயமாக நிறுத்தப்படுகிறது: {{message}}',
  force_kill_browser: '[Camoufox] Firefox செயல்முறை கட்டாயமாக நிறுத்தப்பட்டது pid={{pid}}',
  force_kill_failed: '[Camoufox] கட்டாய நிறுத்தம் தோல்வி: {{message}}',
  close_context_timeout: '[Camoufox] Context மூடும்போது நேரம் முடிந்தது',
  close_context_failed: '[Camoufox] Context மூடுதல் தோல்வி: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb தொடங்க முடியவில்லை',
  xvfb_missing_command: '[Camoufox] {{command}} கிடைக்கவில்லை. xvfb நிறுவவும்',
  max_concurrent_invalid:
    '[Camoufox] maxConcurrent 1 அல்லது அதற்கு மேற்பட்ட முழு எண்ணாக இருக்க வேண்டும்',
  session_unknown: '[Camoufox] தெரியாத அல்லது ஏற்கனவே மூடப்பட்ட அமர்வு',
  session_ended: '[Camoufox] அமர்வு மூடப்பட்டது',
});
