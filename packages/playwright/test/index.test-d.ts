import { expectType, type TypeEqual } from 'ts-expect';
import type { Logger } from '@aomex/logger';
import type { BrowserContext } from 'playwright';
import {
  createPlaywrightService,
  type PlaywrightPage,
  type PlaywrightService,
} from '../src';

type IsNever<T> = [T] extends [never] ? true : false;

declare const logger: Logger;

const withoutRecaptcha = createPlaywrightService({ logger });
expectType<TypeEqual<PlaywrightService<false>, InstanceType<typeof withoutRecaptcha>>>(
  true,
);

const withRecaptcha = createPlaywrightService({
  logger,
  recaptcha: {
    provider: { id: '2captcha', token: 'x' },
  },
});
expectType<TypeEqual<PlaywrightService<true>, InstanceType<typeof withRecaptcha>>>(true);

// @ts-expect-error logger 必填
createPlaywrightService({});

declare const off: PlaywrightService<false>;
declare const on: PlaywrightService<true>;

void off.withPage({}, async (page, context) => {
  expectType<TypeEqual<PlaywrightPage<false>, typeof page>>(true);
  expectType<TypeEqual<false, IsNever<typeof page>>>(true);
  expectType<TypeEqual<BrowserContext, typeof context>>(true);
  await page.goto('https://example.com');
  await page.waitForNavigation();
  // @ts-expect-error 未启用 recaptcha 时解题方法为 never
  await page.solveRecaptchas();
  // @ts-expect-error 未启用 recaptcha 时解题方法为 never
  await page.findRecaptchas();
  return null;
});

void on.withPage({}, async (page, context) => {
  expectType<TypeEqual<PlaywrightPage<true>, typeof page>>(true);
  expectType<TypeEqual<BrowserContext, typeof context>>(true);
  await page.goto('https://example.com');
  await page.solveRecaptchas();
  return null;
});
