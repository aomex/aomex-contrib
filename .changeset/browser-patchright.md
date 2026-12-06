---
'@aomex-contrib/browser': major
---

- 包名由 `@aomex-contrib/playwright` 更名为 `@aomex-contrib/browser`
- 底层驱动改为 Patchright；peer 由 `playwright` 改为 `patchright`
- 移除 `playwright-extra`、stealth、recaptcha 依赖及 `stealth` / `recaptcha` 配置项
- 反检测默认：`channel` 固定 `'chrome'`、`viewport: null`、不注入 UA / 时区 / 语言；Docker 默认仍无头（可选有头 + Xvfb）
