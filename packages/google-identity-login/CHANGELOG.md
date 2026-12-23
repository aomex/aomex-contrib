# @aomex-contrib/google-identity-login

## 0.1.1

### Patch Changes

- [`1993fa0`](https://github.com/aomex/aomex-contrib/commit/1993fa01590450e9fc912b6b72f7f1e580a616ed) Thanks [@geekact](https://github.com/geekact)! - 发布时编译并带上全部语言包，并改用 `@aomex/common` 的 `loadI18nLocale` 加载，避免非中英语言回退英文

## 0.1.0

### Minor Changes

- [`013319f`](https://github.com/aomex/aomex-contrib/commit/013319f96e95278a693f55708798733412f0a947) Thanks [@geekact](https://github.com/geekact)! - 新增 Google Identity Services 登录后端包：验 `credential`（id_token）、`fetchUserInfo`、`exchangeAuthCode` / `refreshAccessToken`；支持额外 `audiences` 与可选 `hd` 域名限制（对接官方 GIS，与前端框架无关）。
