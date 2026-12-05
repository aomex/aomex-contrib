---
"@aomex-contrib/playwright": patch
---

修复未启用 recaptcha 时，`withPage` 回调里的 `page` 被收成 `never`，导致 `page.goto` 等普通方法无法使用
