import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** he-IL */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] הדפדפן אינו מוכן או שהחיבור נותק',
  close_browser_timeout: '[Camoufox] תם הזמן בעת סגירת הדפדפן',
  close_browser_failed: '[Camoufox] הסגירה נכשלה, מתבצע סיום כפוי: {{message}}',
  force_kill_browser: '[Camoufox] תהליך Firefox הסתיים בכפייה pid={{pid}}',
  force_kill_failed: '[Camoufox] הסיום הכפוי נכשל: {{message}}',
  close_context_timeout: '[Camoufox] תם הזמן בעת סגירת Context',
  close_context_failed: '[Camoufox] סגירת Context נכשלה: {{message}}',
  xvfb_start_failed: '[Camoufox] הפעלת Xvfb נכשלה',
  xvfb_missing_command: '[Camoufox] {{command}} לא נמצא. התקינו xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent חייב להיות מספר שלם >= 1',
  session_unknown: '[Camoufox] הפעלה לא מוכרת או שכבר נסגרה',
  session_ended: '[Camoufox] ההפעלה נסגרה',
});
