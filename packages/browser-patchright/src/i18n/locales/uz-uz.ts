import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** uz-UZ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Brauzer tayyor emas yoki ulanish uzildi',
  close_browser_timeout: '[Patchright] Brauzerni yopish vaqti tugadi',
  close_browser_failed:
    '[Patchright] Yopish muvaffaqiyatsiz, majburan to‘xtatilmoqda: {{message}}',
  force_kill_browser: '[Patchright] Chromium jarayoni majburan to‘xtatildi pid={{pid}}',
  force_kill_failed: '[Patchright] Majburan to‘xtatish muvaffaqiyatsiz: {{message}}',
  close_context_timeout: '[Patchright] Contextni yopish vaqti tugadi',
  close_context_failed: '[Patchright] Context yopilmadi: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb ishga tushmadi',
  xvfb_missing_command: '[Patchright] {{command}} topilmadi. xvfb ni o‘rnating',
  max_concurrent_invalid: '[Patchright] maxConcurrent >= 1 butun son bo‘lishi kerak',
  session_unknown: '[Patchright] noma’lum yoki allaqachon yopilgan sessiya',
  session_ended: '[Patchright] sessiya yopilgan',
});
