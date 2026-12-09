import { expectType, type TypeEqual } from 'ts-expect';
import type { Logger } from '@aomex/logger';
import type { BrowserContext, Page } from 'patchright';
import {
  createPatchrightService,
  type BrowserProxy,
  type PatchrightPage,
  type PatchrightService,
} from '../src';

declare const logger: Logger;

const Ctor = createPatchrightService({ logger });
expectType<TypeEqual<PatchrightService, InstanceType<typeof Ctor>>>(true);

// @ts-expect-error logger 必填
createPatchrightService({});

declare const service: PatchrightService;

void service.withPage({}, async (page, context) => {
  expectType<TypeEqual<PatchrightPage, typeof page>>(true);
  expectType<TypeEqual<Page, typeof page>>(true);
  expectType<TypeEqual<BrowserContext, typeof context>>(true);
  await page.goto('https://example.com');
  return null;
});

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
