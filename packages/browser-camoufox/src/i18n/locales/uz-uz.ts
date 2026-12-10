import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** uz-UZ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Brauzer tayyor emas yoki ulanish uzildi',
  close_browser_timeout: '[Camoufox] Brauzerni yopish vaqti tugadi',
  close_browser_failed:
    '[Camoufox] Yopish muvaffaqiyatsiz, majburan to‘xtatilmoqda: {{message}}',
  force_kill_browser: '[Camoufox] Firefox jarayoni majburan to‘xtatildi pid={{pid}}',
  force_kill_failed: '[Camoufox] Majburan to‘xtatish muvaffaqiyatsiz: {{message}}',
  close_context_timeout: '[Camoufox] Contextni yopish vaqti tugadi',
  close_context_failed: '[Camoufox] Context yopilmadi: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb ishga tushmadi',
  xvfb_missing_command: '[Camoufox] {{command}} topilmadi. xvfb ni o‘rnating',
  max_concurrent_invalid: '[Camoufox] maxConcurrent >= 1 butun son bo‘lishi kerak',
  session_unknown: '[Camoufox] noma’lum yoki allaqachon yopilgan sessiya',
  session_ended: '[Camoufox] sessiya yopilgan',
});
