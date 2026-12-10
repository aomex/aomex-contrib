import { expectType, type TypeEqual } from 'ts-expect';
import type { Logger } from '@aomex/logger';
import type { BrowserContext, Page } from 'patchright';
import {
  createHumanCursor,
  createPatchrightService,
  type BrowserProxy,
  type BrowserSession,
  type HumanCursor,
  type PatchrightService,
} from '../src';

declare const logger: Logger;

const Ctor = createPatchrightService({ logger });
expectType<TypeEqual<PatchrightService, InstanceType<typeof Ctor>>>(true);

createPatchrightService({ logger, humanize: { seed: 1 } });

// @ts-expect-error humanize 是光标配置，不是开关
createPatchrightService({ logger, humanize: false });
// @ts-expect-error seed 必须是数字
createPatchrightService({ logger, humanize: { seed: '1' } });

declare const page: Page;
expectType<TypeEqual<HumanCursor, ReturnType<typeof createHumanCursor>>>(true);
createHumanCursor(page, { seed: 1 });

declare const humanCursor: HumanCursor;
void (async () => {
  await humanCursor.click('#submit', { button: 'left', delay: 10, timeout: 1000 });
  // @ts-expect-error force 不能设置
  await humanCursor.click('#submit', { force: true });
  await humanCursor.type('#email', 'a@b.c', { timeout: 500 });
  // @ts-expect-error 打字 delay 不能设置
  await humanCursor.type('#email', 'a@b.c', { delay: 20 });
  await humanCursor.mouse.move(10, 20);
  // @ts-expect-error steps 不能设置
  await humanCursor.mouse.move(10, 20, { steps: 4 });
  await humanCursor.keyboard.type('hello');
  // @ts-expect-error delay 不能设置
  await humanCursor.keyboard.type('hello', { delay: 50 });
})();

// @ts-expect-error logger 必填
createPatchrightService({});

declare const service: PatchrightService;

void service.withPage({ humanize: { seed: 2, os: 'macos' } }, async (page) => {
  expectType<TypeEqual<HumanCursor, typeof page.human>>(true);
  return null;
});

void service.withPage({}, async (page, context) => {
  expectType<TypeEqual<Page, typeof page>>(true);
  expectType<TypeEqual<HumanCursor, typeof page.human>>(true);
  expectType<TypeEqual<BrowserContext, typeof context>>(true);
  const popup = await page.waitForEvent('popup');
  expectType<TypeEqual<HumanCursor, typeof popup.human>>(true);
  const opened = await context.waitForEvent('page');
  expectType<TypeEqual<HumanCursor, typeof opened.human>>(true);
  await page.goto('https://example.com');
  await page.human.click('#submit', { delay: 10 });
  return null;
});

void service.withPage({ bypassAntiDebug: true }, async () => null);
void service.withPage({ bypassAntiDebug: { consoleLog: false } }, async () => null);

void (async () => {
  const session = await service.createSession({});
  expectType<TypeEqual<BrowserSession, typeof session>>(true);
  expectType<TypeEqual<Page, typeof session.page>>(true);
  const page = await session.ensurePage();
  expectType<TypeEqual<Page, typeof page>>(true);
  expectType<TypeEqual<Promise<void>, ReturnType<BrowserSession['close']>>>(true);
  // @ts-expect-error Context 从 page.context() 取
  session.context;
  await session.close();
  // @ts-expect-error 关闭只走 session.close()
  service.closeSession;
})();

const byServer: BrowserProxy = { server: 'socks5://1.2.3.4:1080' };
const byHost: BrowserProxy = { host: '1.2.3.4', port: 8080 };
void byServer;
void byHost;

// @ts-expect-error server 与 host+port 二选一
const invalidProxy: BrowserProxy = {
  server: 'http://1.2.3.4:8080',
  host: '1.2.3.4',
  port: 8080,
};
void invalidProxy;
