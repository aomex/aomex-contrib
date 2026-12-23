# @aomex-contrib/browser-patchright

## 2.1.2

### Patch Changes

- [`1993fa0`](https://github.com/aomex/aomex-contrib/commit/1993fa01590450e9fc912b6b72f7f1e580a616ed) Thanks [@geekact](https://github.com/geekact)! - 发布时编译并带上全部语言包，并改用 `@aomex/common` 的 `loadI18nLocale` 加载，避免非中英语言回退英文

## 2.1.1

### Patch Changes

- [`ad2e23b`](https://github.com/aomex/aomex-contrib/commit/ad2e23b6402077aa7008c6834d6be6bd71515fcb) Thanks [@geekact](https://github.com/geekact)! - `headless` 默认值由 `true` 改为 `false`

- [`f67dadd`](https://github.com/aomex/aomex-contrib/commit/f67daddf87bc262997cec519e49ce8295b00ce21) Thanks [@geekact](https://github.com/geekact)! - 关闭 Browser / Context 失败时改为 `logger.warn(error, message)`，保留完整异常栈

## 2.1.0

### Minor Changes

- [`dd1f109`](https://github.com/aomex/aomex-contrib/commit/dd1f109c63abfd1b7b0267bfe0ed550e8ad9ab3c) Thanks [@geekact](https://github.com/geekact)! - 为每个 Page 挂上人类化光标 page.human

## 2.0.0

### Major Changes

- [`6c0995c`](https://github.com/aomex/aomex-contrib/commit/6c0995c4525cccd141c0e4adf3ee493983a37a64) Thanks [@geekact](https://github.com/geekact)! - 包名由 `@aomex-contrib/browser` 更名为 `@aomex-contrib/browser-patchright`

### Minor Changes

- [`b755040`](https://github.com/aomex/aomex-contrib/commit/b7550400feca23f2473e8eca69fbd07bed3c0794) Thanks [@geekact](https://github.com/geekact)! - 新增 `@aomex-contrib/browser-common`：抽出绕过反调试、`BrowserProxy` / `toPlaywrightProxy`、Xvfb 公共核与泛型 `BrowserSession`；`browser-camoufox` / `browser-patchright` 支持按需开启 `bypassAntiDebug`（默认关闭）

- [`67480af`](https://github.com/aomex/aomex-contrib/commit/67480afae7ac62b8f8dfede27742c8d90cc0e2be) Thanks [@geekact](https://github.com/geekact)! - 新增 `createSession` / `session.close()`。`BrowserSession.ensurePage()` 在 Page 或 Context 失效时重建；`withPage` 改为基于同一租约实现

- [`b5ede82`](https://github.com/aomex/aomex-contrib/commit/b5ede82d0c103fc3919128f3c35810b1f214e5ab) Thanks [@geekact](https://github.com/geekact)! - Linux 有头且无 DISPLAY 时改为每个进程独占 Xvfb，在 onDestroy 结束时关掉；启动失败时也会关掉，不再共用 `:99`

### Patch Changes

- Updated dependencies [[`b755040`](https://github.com/aomex/aomex-contrib/commit/b7550400feca23f2473e8eca69fbd07bed3c0794)]:
  - @aomex-contrib/browser-common@0.2.0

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
