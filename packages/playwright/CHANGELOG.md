# @aomex-contrib/playwright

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
