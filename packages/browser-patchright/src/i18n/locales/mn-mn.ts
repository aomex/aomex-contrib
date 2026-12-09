import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** mn-MN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] Хөтөч бэлэн биш эсвэл холболт тасарсан',
  close_browser_timeout: '[Patchright] Хөтчийг хаах хугацаа хэтэрлээ',
  close_browser_failed: '[Patchright] Хаах амжилтгүй, албадан зогсооно: {{message}}',
  force_kill_browser: '[Patchright] Chromium процессыг албадан зогсоолоо pid={{pid}}',
  force_kill_failed: '[Patchright] Албадан зогсоох амжилтгүй: {{message}}',
  close_context_timeout: '[Patchright] Context хаах хугацаа хэтэрлээ',
  close_context_failed: '[Patchright] Context хаах амжилтгүй: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb эхлүүлж чадсангүй',
  xvfb_missing_command: '[Patchright] {{command}} олдсонгүй. xvfb суулгана уу',
  max_concurrent_invalid: '[Patchright] maxConcurrent нь >= 1 бүхэл тоо байх ёстой',
  session_unknown: '[Patchright] тодорхойгүй эсвэл аль хэдийн хаагдсан сесс',
  session_ended: '[Patchright] сесс хаагдсан',
});
