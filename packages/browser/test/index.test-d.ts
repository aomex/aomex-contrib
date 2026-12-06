import { expectType, type TypeEqual } from 'ts-expect';
import type { Logger } from '@aomex/logger';
import type { BrowserContext, Page } from 'patchright';
import {
  createPlaywrightService,
  type PlaywrightPage,
  type PlaywrightService,
} from '../src';

declare const logger: Logger;

const Ctor = createPlaywrightService({ logger });
expectType<TypeEqual<PlaywrightService, InstanceType<typeof Ctor>>>(true);

// @ts-expect-error logger 必填
createPlaywrightService({});

declare const service: PlaywrightService;

void service.withPage({}, async (page, context) => {
  expectType<TypeEqual<PlaywrightPage, typeof page>>(true);
  expectType<TypeEqual<Page, typeof page>>(true);
  expectType<TypeEqual<BrowserContext, typeof context>>(true);
  await page.goto('https://example.com');
  return null;
});
