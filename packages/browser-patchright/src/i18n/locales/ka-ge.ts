import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ka-GE */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] ბრაუზერი მზად არ არის ან კავშირი გაწყდა',
  close_browser_timeout: '[Patchright] ბრაუზერის დახურვის დრო ამოიწურა',
  close_browser_failed:
    '[Patchright] დახურვა ვერ მოხერხდა, იძულებითი შეწყვეტა: {{message}}',
  force_kill_browser: '[Patchright] Chromium-ის პროცესი იძულებით შეწყდა pid={{pid}}',
  force_kill_failed: '[Patchright] იძულებითი შეწყვეტა ვერ მოხერხდა: {{message}}',
  close_context_timeout: '[Patchright] Context-ის დახურვის დრო ამოიწურა',
  close_context_failed: '[Patchright] Context-ის დახურვა ვერ მოხერხდა: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb-ის გაშვება ვერ მოხერხდა',
  xvfb_missing_command: '[Patchright] {{command}} ვერ მოიძებნა. დააყენეთ xvfb',
  max_concurrent_invalid: '[Patchright] maxConcurrent უნდა იყოს მთელი რიცხვი >= 1',
  session_unknown: '[Patchright] უცნობი ან უკვე დახურული სესია',
  session_ended: '[Patchright] სესია დახურულია',
});
