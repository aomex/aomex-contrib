---
'@aomex-contrib/browser-camoufox': patch
'@aomex-contrib/browser-patchright': patch
'@aomex-contrib/google-identity-login': patch
'@aomex-contrib/oauth2-apple': patch
'@aomex-contrib/oauth2-wechat': patch
'@aomex-contrib/oauth2-wecom': patch
'@aomex-contrib/wechat-mini-program-login': patch
---

发布时编译并带上全部语言包，并改用 `@aomex/common` 的 `loadI18nLocale` 加载，避免非中英语言回退英文
