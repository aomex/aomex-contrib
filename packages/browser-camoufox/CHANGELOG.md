# @aomex-contrib/browser-camoufox

## 2.0.2

### Patch Changes

- [`1993fa0`](https://github.com/aomex/aomex-contrib/commit/1993fa01590450e9fc912b6b72f7f1e580a616ed) Thanks [@geekact](https://github.com/geekact)! - 发布时编译并带上全部语言包，并改用 `@aomex/common` 的 `loadI18nLocale` 加载，避免非中英语言回退英文

## 2.0.1

### Patch Changes

- [`ad2e23b`](https://github.com/aomex/aomex-contrib/commit/ad2e23b6402077aa7008c6834d6be6bd71515fcb) Thanks [@geekact](https://github.com/geekact)! - `headless` 默认值由 `true` 改为 `false`

- [`f67dadd`](https://github.com/aomex/aomex-contrib/commit/f67daddf87bc262997cec519e49ce8295b00ce21) Thanks [@geekact](https://github.com/geekact)! - 关闭 Browser / Context 失败时改为 `logger.warn(error, message)`，保留完整异常栈

## 2.0.0

### Major Changes

- [`4509dd8`](https://github.com/aomex/aomex-contrib/commit/4509dd8d181ab8b20b9e44cfde6fafb0a31c7d4b) Thanks [@geekact](https://github.com/geekact)! - 新增 `@aomex-contrib/browser-camoufox`：基于 Camoufox 的 Browser Service

### Minor Changes

- [`b755040`](https://github.com/aomex/aomex-contrib/commit/b7550400feca23f2473e8eca69fbd07bed3c0794) Thanks [@geekact](https://github.com/geekact)! - 新增 `@aomex-contrib/browser-common`：抽出绕过反调试、`BrowserProxy` / `toPlaywrightProxy`、Xvfb 公共核与泛型 `BrowserSession`；`browser-camoufox` / `browser-patchright` 支持按需开启 `bypassAntiDebug`（默认关闭）

### Patch Changes

- Updated dependencies [[`b755040`](https://github.com/aomex/aomex-contrib/commit/b7550400feca23f2473e8eca69fbd07bed3c0794)]:
  - @aomex-contrib/browser-common@0.2.0
