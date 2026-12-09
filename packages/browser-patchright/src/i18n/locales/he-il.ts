import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** he-IL */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] הדפדפן אינו מוכן או שהחיבור נותק',
  close_browser_timeout: '[Patchright] תם הזמן בעת סגירת הדפדפן',
  close_browser_failed: '[Patchright] הסגירה נכשלה, מתבצע סיום כפוי: {{message}}',
  force_kill_browser: '[Patchright] תהליך Chromium הסתיים בכפייה pid={{pid}}',
  force_kill_failed: '[Patchright] הסיום הכפוי נכשל: {{message}}',
  close_context_timeout: '[Patchright] תם הזמן בעת סגירת Context',
  close_context_failed: '[Patchright] סגירת Context נכשלה: {{message}}',
  xvfb_start_failed: '[Patchright] הפעלת Xvfb נכשלה',
  xvfb_missing_command: '[Patchright] {{command}} לא נמצא. התקינו xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent חייב להיות מספר שלם >= 1',
  session_unknown: '[Patchright] הפעלה לא מוכרת או שכבר נסגרה',
  session_ended: '[Patchright] ההפעלה נסגרה',
});
