import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** km-KH */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] កម្មវិធីរុករកមិនទាន់រួចរាល់ ឬការតភ្ជាប់បានផ្តាច់',
  close_browser_timeout: '[Camoufox] អស់ពេលពេលបិទកម្មវិធីរុករក',
  close_browser_failed: '[Camoufox] បិទមិនបាន កំពុងបង្ខំបញ្ឈប់៖ {{message}}',
  force_kill_browser: '[Camoufox] បានបង្ខំបញ្ឈប់ដំណើរការ Firefox pid={{pid}}',
  force_kill_failed: '[Camoufox] ការបង្ខំបញ្ឈប់បរាជ័យ៖ {{message}}',
  close_context_timeout: '[Camoufox] អស់ពេលពេលបិទ Context',
  close_context_failed: '[Camoufox] បិទ Context មិនបាន៖ {{message}}',
  xvfb_start_failed: '[Camoufox] ចាប់ផ្តើម Xvfb មិនបាន',
  xvfb_missing_command: '[Camoufox] រក {{command}} មិនឃើញ។ សូមដំឡើង xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent ត្រូវតែជាចំនួនគត់ >= 1',
  session_unknown: '[Camoufox] សម័យមិនស្គាល់ ឬបានបិទរួចហើយ',
  session_ended: '[Camoufox] សម័យត្រូវបានបិទ',
});
