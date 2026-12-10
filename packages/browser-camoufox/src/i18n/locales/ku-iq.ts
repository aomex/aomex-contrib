import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ku-IQ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] وێبگەڕ ئامادە نییە یان پەیوەندی پچڕاوە',
  close_browser_timeout: '[Camoufox] کاتی داخستنی وێبگەڕ تەواو بوو',
  close_browser_failed: '[Camoufox] داخستن سەرکەوتوو نەبوو، بە زۆر دەوەستێت: {{message}}',
  force_kill_browser: '[Camoufox] پرۆسەی Firefox بە زۆر وەستا pid={{pid}}',
  force_kill_failed: '[Camoufox] وەستاندنی بە زۆر سەرکەوتوو نەبوو: {{message}}',
  close_context_timeout: '[Camoufox] کاتی داخستنی Context تەواو بوو',
  close_context_failed: '[Camoufox] داخستنی Context سەرکەوتوو نەبوو: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb دەستپێنەکرا',
  xvfb_missing_command: '[Camoufox] {{command}} نەدۆزرایەوە. xvfb دابمەزرێنە',
  max_concurrent_invalid: '[Camoufox] maxConcurrent دەبێت ژمارەیەکی تەواو بێت >= 1',
  session_unknown: '[Camoufox] دانیشتنێکی نەناسراو یان پێشتر داخراو',
  session_ended: '[Camoufox] دانیشتن داخراوە',
});
