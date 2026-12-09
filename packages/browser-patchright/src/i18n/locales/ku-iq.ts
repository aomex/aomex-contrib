import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ku-IQ */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] وێبگەڕ ئامادە نییە یان پەیوەندی پچڕاوە',
  close_browser_timeout: '[Patchright] کاتی داخستنی وێبگەڕ تەواو بوو',
  close_browser_failed:
    '[Patchright] داخستن سەرکەوتوو نەبوو، بە زۆر دەوەستێت: {{message}}',
  force_kill_browser: '[Patchright] پرۆسەی Chromium بە زۆر وەستا pid={{pid}}',
  force_kill_failed: '[Patchright] وەستاندنی بە زۆر سەرکەوتوو نەبوو: {{message}}',
  close_context_timeout: '[Patchright] کاتی داخستنی Context تەواو بوو',
  close_context_failed: '[Patchright] داخستنی Context سەرکەوتوو نەبوو: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb دەستپێنەکرا',
  xvfb_missing_command: '[Patchright] {{command}} نەدۆزرایەوە. xvfb دابمەزرێنە',
  max_concurrent_invalid: '[Patchright] maxConcurrent دەبێت ژمارەیەکی تەواو بێت >= 1',
  session_unknown: '[Patchright] دانیشتنێکی نەناسراو یان پێشتر داخراو',
  session_ended: '[Patchright] دانیشتن داخراوە',
});
