---
'@aomex-contrib/browser-patchright': minor
---

Linux 有头且无 DISPLAY 时改为每个进程独占 Xvfb，在 onDestroy 结束时关掉；启动失败时也会关掉，不再共用 `:99`
