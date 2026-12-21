---
'@aomex-contrib/project-tools': patch
---

统一 aomex CLI 解析：优先项目 `scripts.aomex`，再找 `@aomex/console/bin`，最后回退到 `node_modules/@aomex/console/bin.mjs`。
