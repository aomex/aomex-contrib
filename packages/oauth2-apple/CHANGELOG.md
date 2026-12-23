# @aomex-contrib/oauth2-apple

## 0.1.2

### Patch Changes

- [`1993fa0`](https://github.com/aomex/aomex-contrib/commit/1993fa01590450e9fc912b6b72f7f1e580a616ed) Thanks [@geekact](https://github.com/geekact)! - 发布时编译并带上全部语言包，并改用 `@aomex/common` 的 `loadI18nLocale` 加载，避免非中英语言回退英文

## 0.1.1

### Patch Changes

- [`3cd112e`](https://github.com/aomex/aomex-contrib/commit/3cd112e719a492344f4b80efa9409dd114f17215) Thanks [@geekact](https://github.com/geekact)! - 不再导出厂商预设对象，仅通过客户端类使用

## 0.1.0

### Minor Changes

- [`013319f`](https://github.com/aomex/aomex-contrib/commit/013319f96e95278a693f55708798733412f0a947) Thanks [@geekact](https://github.com/geekact)! - 新增厂商 OAuth2 / OIDC 客户端包：Google、Microsoft、Apple、GitHub、Discord、GitLab、LinkedIn、Facebook、Twitter（X）、Spotify。

  - 纯 OAuth2 厂商默认 `callback` 返回 `{ base, userinfo }`
  - Apple：`form_post` + JWT `client_secret`；默认 profile 为 `{ claims, user }`（`user` 仅首次授权可能有姓名）
