import { createServer } from 'node:http';
import { createInterface } from 'node:readline';
import { registerWhyRunning } from '../../src/index';

const delay = Number(process.env['WHY_DELAY'] ?? 50);
const mode = process.env['WHY_MODE'] ?? 'interval';
const selfRegister = process.env['WHY_SELF_REGISTER'] !== '0';

if (selfRegister) {
  registerWhyRunning({
    delay,
    nodeModules: process.env['WHY_NODE_MODULES'] === '1',
  });
  if (process.env['WHY_DOUBLE'] === '1') {
    registerWhyRunning({ delay: delay * 10 });
  }
}

if (mode === 'server') {
  createServer((_req, res) => {
    res.end('ok');
  }).listen(0);
} else {
  setInterval(() => {}, 60_000);
}

process.stdout.write('ready\n');

// Windows 上 child.kill('SIGTERM'|'SIGINT') 不会进入进程内 handler（等同强杀），
// 测试改为经 stdin 通知后 process.emit，跨平台一致。
createInterface({ input: process.stdin }).on('line', (line) => {
  const cmd = line.trim();
  if (cmd === 'SIGINT' || cmd === 'SIGTERM' || cmd === 'aomex:exit') {
    process.emit(cmd, 0);
  }
});
