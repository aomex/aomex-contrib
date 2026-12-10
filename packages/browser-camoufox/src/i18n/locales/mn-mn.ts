import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** mn-MN */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Camoufox] Хөтөч бэлэн биш эсвэл холболт тасарсан',
  close_browser_timeout: '[Camoufox] Хөтчийг хаах хугацаа хэтэрлээ',
  close_browser_failed: '[Camoufox] Хаах амжилтгүй, албадан зогсооно: {{message}}',
  force_kill_browser: '[Camoufox] Firefox процессыг албадан зогсоолоо pid={{pid}}',
  force_kill_failed: '[Camoufox] Албадан зогсоох амжилтгүй: {{message}}',
  close_context_timeout: '[Camoufox] Context хаах хугацаа хэтэрлээ',
  close_context_failed: '[Camoufox] Context хаах амжилтгүй: {{message}}',
  xvfb_start_failed: '[Camoufox] Xvfb эхлүүлж чадсангүй',
  xvfb_missing_command: '[Camoufox] {{command}} олдсонгүй. xvfb суулгана уу',
  max_concurrent_invalid: '[Camoufox] maxConcurrent нь >= 1 бүхэл тоо байх ёстой',
  session_unknown: '[Camoufox] тодорхойгүй эсвэл аль хэдийн хаагдсан сесс',
  session_ended: '[Camoufox] сесс хаагдсан',
});
