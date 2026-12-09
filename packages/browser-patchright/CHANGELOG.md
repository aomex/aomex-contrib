# @aomex-contrib/browser-patchright

## 1.0.2

### Patch Changes

- [`b63fa46`](https://github.com/aomex/aomex-contrib/commit/b63fa46acbb3ca16f0da43072eb31e4b737ad700) Thanks [@geekact](https://github.com/geekact)! - `BrowserProxy` 改为 `server` 与 `host`+`port` 二选一；`host`+`port` 支持 `protocol`（默认 `http`）

## 1.0.1

### Patch Changes

- [`d0c723a`](https://github.com/aomex/aomex-contrib/commit/d0c723ac619a963b33718ff49de52080062b3ec3) Thanks [@geekact](https://github.com/geekact)! - 关停时不再让 Playwright 抢先关掉浏览器，避免进行中的点击被进程信号打断

## 1.0.0

### Major Changes

- [`eb9e293`](https://github.com/aomex/aomex-contrib/commit/eb9e293afc5e553ed884cd278f0fabe09db1e297) Thanks [@geekact](https://github.com/geekact)! - - 包名由 `@aomex-contrib/playwright` 更名为 `@aomex-contrib/browser`
  - 底层驱动改为 Patchright；peer 由 `playwright` 改为 `patchright`
  - 移除 `playwright-extra`、stealth、recaptcha 依赖及 `stealth` / `recaptcha` 配置项
  - 反检测默认：`channel` 固定 `'chrome'`、`viewport: null`、不注入 UA / 时区 / 语言；Docker 默认仍无头（可选有头 + Xvfb）

## 0.3.2

### Patch Changes

- [`763206a`](https://github.com/aomex/aomex-contrib/commit/763206aa2f085192e397a1dd3fa994fa1d5ba906) Thanks [@geekact](https://github.com/geekact)! - 超时竞速里的定时器可能拖住进程退出

## 0.3.1

### Patch Changes

- [`aec988b`](https://github.com/aomex/aomex-contrib/commit/aec988bbfce31bf8ea76707c6abdc0b9c111f50f) Thanks [@geekact](https://github.com/geekact)! - 修复未启用 recaptcha 时，`withPage` 回调里的 `page` 被收成 `never`，导致 `page.goto` 等普通方法无法使用

## 0.3.0

### Minor Changes

- [`e99f20f`](https://github.com/aomex/aomex-contrib/commit/e99f20fae0eed3544433a312993023258aebaed4) Thanks [@geekact](https://github.com/geekact)! - 包名由 `@aomex-contrib/playwright-service` 更名为 `@aomex-contrib/playwright`

## 0.2.0

### Minor Changes

- [`0d8018b`](https://github.com/aomex/aomex-contrib/commit/0d8018b156edece0ea04774955c7e0d381d2d235) Thanks [@geekact](https://github.com/geekact)! - 新增 `@aomex-contrib/playwright-service`：基于 Playwright 的 Browser Service
