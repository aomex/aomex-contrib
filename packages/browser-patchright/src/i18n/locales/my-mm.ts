import { I18n } from '@aomex/common';
import { zh } from './zh-cn';

/** my-MM */
export default I18n.satisfies(zh).define({
  browser_not_ready: '[Patchright] ဘရောက်ဇာ အဆင်သင့်မဖြစ်သေးပါ သို့မဟုတ် ချိတ်ဆက်မှု ပြတ်သွားသည်',
  close_browser_timeout: '[Patchright] ဘရောက်ဇာ ပိတ်နေစဉ် အချိန်ကုန်သွားသည်',
  close_browser_failed: '[Patchright] ပိတ်၍မရပါ၊ အတင်းရပ်တန့်သည်: {{message}}',
  force_kill_browser: '[Patchright] Chromium လုပ်ငန်းစဉ်ကို အတင်းရပ်တန့်ခဲ့သည် pid={{pid}}',
  force_kill_failed: '[Patchright] အတင်းရပ်တန့်မှု မအောင်မြင်ပါ: {{message}}',
  close_context_timeout: '[Patchright] Context ပိတ်နေစဉ် အချိန်ကုန်သွားသည်',
  close_context_failed: '[Patchright] Context ပိတ်၍မရပါ: {{message}}',
  xvfb_start_failed: '[Patchright] Xvfb စတင်၍မရပါ',
  xvfb_missing_command: '[Patchright] {{command}} ကို မတွေ့ပါ။ xvfb ကို ထည့်သွင်းပါ',
  max_concurrent_invalid: '[Patchright] maxConcurrent သည် 1 သို့မဟုတ် ထို့ထက်ကြီးသော ကိန်းပြည့်ဖြစ်ရမည်',
  session_unknown: '[Patchright] မသိသော သို့မဟုတ် ပိတ်ပြီးသား စက်ရှင်',
  session_ended: '[Patchright] စက်ရှင် ပိတ်ပြီးပါပြီ',
});
