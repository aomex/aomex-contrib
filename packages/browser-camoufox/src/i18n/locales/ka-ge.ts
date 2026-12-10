import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** ka-GE */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] ბრაუზერი მზად არ არის ან კავშირი გაწყდა',
  close_browser_timeout: '[Camoufox] ბრაუზერის დახურვის დრო ამოიწურა',
  close_browser_failed:
    '[Camoufox] დახურვა ვერ მოხერხდა, იძულებითი შეწყვეტა: {{message}}',
  force_kill_browser: '[Camoufox] Firefox-ის პროცესი იძულებით შეწყდა pid={{pid}}',
  force_kill_failed: '[Camoufox] იძულებითი შეწყვეტა ვერ მოხერხდა: {{message}}',
  close_context_timeout: '[Camoufox] Context-ის დახურვის დრო ამოიწურა',
  close_context_failed: '[Camoufox] Context-ის დახურვა ვერ მოხერხდა: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb-ის გაშვება ვერ მოხერხდა',
  xvfb_missing_command: '[Camoufox] {{command}} ვერ მოიძებნა. დააყენეთ xvfb',
  max_concurrent_invalid: '[Camoufox] maxConcurrent უნდა იყოს მთელი რიცხვი >= 1',
  session_unknown: '[Camoufox] უცნობი ან უკვე დახურული სესია',
  session_ended: '[Camoufox] სესია დახურულია',
});
