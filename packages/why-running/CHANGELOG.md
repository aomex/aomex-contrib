# @aomex-contrib/why-running

## 0.3.0

### Minor Changes

- [`74f7bd9`](https://github.com/aomex/aomex-contrib/commit/74f7bd9225fb7de42287dfcf1e7a0a185edc2b3a) Thanks [@geekact](https://github.com/geekact)! - 关停触发源增加进程事件 `aomex:exit`（如 `ConsoleApp.exit()` 收尾后）

## 0.2.0

### Minor Changes

- [`68022e8`](https://github.com/aomex/aomex-contrib/commit/68022e86b1a3014afca42a42c00b1ee74e5b7592) Thanks [@geekact](https://github.com/geekact)! - 支持通过环境变量 `WHY_RUNNING_DELAY` 设置 dump 延迟；默认 delay 调整为 5000ms

## 0.1.0

### Minor Changes

- [`ac70d2a`](https://github.com/aomex/aomex-contrib/commit/ac70d2a3d4fa3a40b5d6f89040deda68312f8a02) Thanks [@geekact](https://github.com/geekact)! - 新包：SIGINT 后若进程未退出，打印仍保持运行的 async handle 与调用栈
