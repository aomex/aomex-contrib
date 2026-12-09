---
'@aomex-contrib/browser-patchright': minor
---

新增 `createSession` / `session.close()`。`BrowserSession.ensurePage()` 在 Page 或 Context 失效时重建；`withPage` 改为基于同一租约实现
