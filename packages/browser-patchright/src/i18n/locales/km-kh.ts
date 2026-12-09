import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** km-KH */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] កម្មវិធីរុករកមិនទាន់រួចរាល់ ឬការតភ្ជាប់បានផ្តាច់',
  close_browser_timeout: '[Patchright] អស់ពេលពេលបិទកម្មវិធីរុករក',
  close_browser_failed: '[Patchright] បិទមិនបាន កំពុងបង្ខំបញ្ឈប់៖ {{message}}',
  force_kill_browser: '[Patchright] បានបង្ខំបញ្ឈប់ដំណើរការ Chromium pid={{pid}}',
  force_kill_failed: '[Patchright] ការបង្ខំបញ្ឈប់បរាជ័យ៖ {{message}}',
  close_context_timeout: '[Patchright] អស់ពេលពេលបិទ Context',
  close_context_failed: '[Patchright] បិទ Context មិនបាន៖ {{message}}',
  xvfb_start_failed: '[Patchright] ចាប់ផ្តើម Xvfb មិនបាន',
  xvfb_missing_command: '[Patchright] រក {{command}} មិនឃើញ។ សូមដំឡើង xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent ត្រូវតែជាចំនួនគត់ >= 1',
  session_unknown: '[Patchright] សម័យមិនស្គាល់ ឬបានបិទរួចហើយ',
  session_ended: '[Patchright] សម័យត្រូវបានបិទ',
});
