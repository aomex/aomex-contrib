import { combineServices, internalDestroyServices, sleep } from '@aomex/common';
import { afterEach, expect, test, vi } from 'vitest';
import type { Browser, BrowserContext, Page } from 'playwright-core';
import type { Logger } from '@aomex/logger';

vi.mock('camoufox', async (importOriginal) => {
  const actual = await importOriginal<typeof import('camoufox')>();
  return {
    ...actual,
    Camoufox: vi.fn(),
    NewContext: vi.fn(),
  };
});

import { Camoufox, NewContext } from 'camoufox';
import {
  BrowserSession,
  createCamoufoxService,
  i18n,
  type CamoufoxServiceCtor,
} from '../src';

const logger = { warn: vi.fn() } as unknown as Logger;
const CamoufoxMock = vi.mocked(Camoufox);
const NewContextMock = vi.mocked(NewContext);

afterEach(async () => {
  vi.restoreAllMocks();
  CamoufoxMock.mockReset();
  NewContextMock.mockReset();
  await internalDestroyServices();
});

function mockPage(): Page & { emitClose(): void } {
  let closed = false;
  const listeners: Array<() => void> = [];
  return {
    isClosed: () => closed,
    once(event: string, cb: () => void) {
      if (event === 'close') listeners.push(cb);
    },
    emitClose() {
      closed = true;
      for (const cb of [...listeners]) cb();
    },
  } as unknown as Page & { emitClose(): void };
}

function mockContext(page: Page = mockPage()): BrowserContext & { emitClose(): void } {
  const closeListeners: Array<() => void> = [];
  return {
    setDefaultTimeout: vi.fn(),
    setDefaultNavigationTimeout: vi.fn(),
    addCookies: vi.fn(async () => {}),
    addInitScript: vi.fn(async () => {}),
    newPage: vi.fn(async () => page),
    close: vi.fn(async () => {}),
    once(event: string, cb: () => void) {
      if (event === 'close') closeListeners.push(cb);
    },
    emitClose() {
      for (const cb of [...closeListeners]) cb();
    },
  } as unknown as BrowserContext & { emitClose(): void };
}

function mockBrowser(overrides?: {
  close?: () => Promise<void>;
  isConnected?: () => boolean;
}): Browser {
  return {
    isConnected: overrides?.isConnected ?? (() => true),
    close: overrides?.close ?? (async () => {}),
    process: () => null,
  } as unknown as Browser;
}

function stubLaunch(Ctor: CamoufoxServiceCtor, impl: () => Promise<Browser>) {
  return vi
    .spyOn(
      Ctor.prototype as unknown as { launchBrowser: () => Promise<Browser> },
      'launchBrowser',
    )
    .mockImplementation(impl);
}

test('onInit 启动失败时关掉已经拉起的 Xvfb', async () => {
  const Ctor = createCamoufoxService({ logger, headless: true });
  const release = vi.spyOn(
    Ctor.prototype as unknown as { releaseDisplay(): void },
    'releaseDisplay',
  );
  stubLaunch(Ctor, async () => {
    throw new Error('launch failed');
  });

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await expect(services.browser.getStats()).rejects.toThrow('launch failed');
  expect(release).toHaveBeenCalledTimes(1);
});

test('withPage 走 NewContext；结束后关 Context', async () => {
  const context = mockContext();
  NewContextMock.mockResolvedValue(context);
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const result = await services.browser.withPage(
    {
      proxy: { host: '1.2.3.4', port: 8080, username: 'u', password: 'p' },
    },
    async () => 'ok',
  );

  expect(result).toBe('ok');
  expect(NewContextMock).toHaveBeenCalledWith(
    expect.anything(),
    expect.objectContaining({
      proxy: { server: 'http://1.2.3.4:8080', username: 'u', password: 'p' },
    }),
  );
  expect(context.addInitScript).not.toHaveBeenCalled();
  expect(context.close).toHaveBeenCalled();
});

test('bypassAntiDebug: true 注入全部能力', async () => {
  const context = mockContext();
  NewContextMock.mockResolvedValue(context);
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await services.browser.withPage({ bypassAntiDebug: true }, async () => 'ok');

  expect(context.addInitScript).toHaveBeenCalledTimes(1);
  expect(context.addInitScript).toHaveBeenCalledWith(
    expect.stringContaining('Prevented debugger'),
  );
  expect(context.addInitScript).toHaveBeenCalledWith(
    expect.stringContaining('Prevented clear'),
  );
});

test('bypassAntiDebug 对象模式可按项关闭', async () => {
  const context = mockContext();
  NewContextMock.mockResolvedValue(context);
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await services.browser.withPage(
    {
      bypassAntiDebug: {
        consoleClear: false,
        consoleTable: false,
        consoleLog: false,
        iframeConsole: false,
      },
    },
    async () => 'ok',
  );

  const script = vi.mocked(context.addInitScript).mock.calls[0]?.[0];
  expect(script).toContain('Prevented debugger');
  expect(script).not.toContain('Prevented clear');
});

test('createSession 占名额；session.close 后释放', async () => {
  const context = mockContext();
  NewContextMock.mockResolvedValue(context);
  const Ctor = createCamoufoxService({ logger, headless: true, maxConcurrent: 1 });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  expect(await services.browser.getStats()).toMatchObject({ active: 1 });

  let started = false;
  const queued = services.browser.withPage({}, async () => {
    started = true;
    return 'q';
  });
  await sleep(20);
  expect(started).toBe(false);

  await session.close();
  expect(await queued).toBe('q');
});

test('idleTimeout 空闲后关 Browser，再次 withPage 会 relaunch', async () => {
  const launched: Browser[] = [];
  const closed: Browser[] = [];
  NewContextMock.mockImplementation(async () => mockContext());

  const Ctor = createCamoufoxService({ logger, headless: true, idleTimeout: 40 });
  stubLaunch(Ctor, async () => {
    const browser = mockBrowser({
      close: async () => {
        closed.push(browser);
      },
    });
    launched.push(browser);
    return browser;
  });

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await services.browser.withPage({}, async () => 'a');
  expect(launched).toHaveLength(1);
  await sleep(80);
  expect(closed).toHaveLength(1);

  await services.browser.withPage({}, async () => 'b');
  expect(launched).toHaveLength(2);
});

test('launch 默认有头、开启 humanize，并关掉信号处理', async () => {
  CamoufoxMock.mockResolvedValue(mockBrowser());
  NewContextMock.mockResolvedValue(mockContext());
  const Ctor = createCamoufoxService({ logger });
  vi.spyOn(
    Ctor.prototype as unknown as { prepareDisplay: () => Promise<string | null> },
    'prepareDisplay',
  ).mockResolvedValue(null);

  const services = await combineServices({
    browser: async () => Ctor,
  });
  await services.browser.getStats();

  expect(CamoufoxMock).toHaveBeenCalledWith(
    expect.objectContaining({
      headless: false,
      humanize: true,
      handleSIGINT: false,
      handleSIGTERM: false,
      handleSIGHUP: false,
    }),
  );
});

test('humanize: false 传给 Camoufox', async () => {
  CamoufoxMock.mockResolvedValue(mockBrowser());
  NewContextMock.mockResolvedValue(mockContext());
  const Ctor = createCamoufoxService({ logger, headless: true, humanize: false });

  const services = await combineServices({
    browser: async () => Ctor,
  });
  await services.browser.getStats();

  expect(CamoufoxMock).toHaveBeenCalledWith(expect.objectContaining({ humanize: false }));
});

test('maxConcurrent 非法值抛错', () => {
  expect(() => createCamoufoxService({ logger, maxConcurrent: 0 })).toThrow(
    i18n.t('max_concurrent_invalid'),
  );
});

test('createSession 创建中途失败时关闭 Context 并释放名额', async () => {
  const context = mockContext();
  (context.newPage as ReturnType<typeof vi.fn>).mockRejectedValue(
    new Error('newPage failed'),
  );
  NewContextMock.mockResolvedValue(context);
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await expect(services.browser.createSession({})).rejects.toThrow('newPage failed');
  expect(context.close).toHaveBeenCalled();
  expect(await services.browser.getStats()).toMatchObject({ active: 0 });
});

const sampleCookie = {
  name: 'sid',
  value: '1',
  domain: 'example.com',
  path: '/',
  expires: -1,
  httpOnly: false,
  secure: false,
  sameSite: 'Lax' as const,
};

test('addCookies 失败时关闭 Context 并释放名额', async () => {
  const context = mockContext();
  (context.addCookies as ReturnType<typeof vi.fn>).mockRejectedValue(
    new Error('bad cookies'),
  );
  NewContextMock.mockResolvedValue(context);
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await expect(
    services.browser.createSession({ cookies: [sampleCookie] }),
  ).rejects.toThrow('bad cookies');
  expect(context.close).toHaveBeenCalledTimes(1);
  expect(await services.browser.getStats()).toMatchObject({ active: 0 });
});

test('ensurePage 重建时 addCookies 失败会关闭新建的 Context', async () => {
  const contexts: Array<ReturnType<typeof mockContext>> = [];
  NewContextMock.mockImplementation(async () => {
    const context = mockContext();
    if (contexts.length > 0) {
      (context.addCookies as ReturnType<typeof vi.fn>).mockRejectedValue(
        new Error('bad cookies'),
      );
    }
    contexts.push(context);
    return context;
  });
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({ cookies: [sampleCookie] });
  contexts[0]?.emitClose();
  await expect(session.ensurePage()).rejects.toThrow('bad cookies');
  expect(contexts[1]?.close).toHaveBeenCalledTimes(1);
  expect(contexts[0]?.close).not.toHaveBeenCalled();
  expect(await services.browser.getStats()).toMatchObject({ active: 1 });
  await session.close();
});

test('Page 关闭后 ensurePage 在原 Context 新开', async () => {
  const pages: Array<Page & { emitClose(): void }> = [];
  const context = mockContext();
  (context.newPage as ReturnType<typeof vi.fn>).mockImplementation(async () => {
    const page = mockPage();
    pages.push(page);
    return page;
  });
  NewContextMock.mockResolvedValue(context);
  const Ctor = createCamoufoxService({ logger, headless: true, maxConcurrent: 1 });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  expect(session).toBeInstanceOf(BrowserSession);
  const first = pages[0];
  if (!first) throw new Error('missing page');
  first.emitClose();

  const page = await session.ensurePage();
  expect(pages).toHaveLength(2);
  expect(page).toBe(pages[1]);
  expect(session.page).toBe(page);
  expect(NewContextMock).toHaveBeenCalledTimes(1);
  expect(await services.browser.getStats()).toMatchObject({ active: 1 });
  await session.close();
});

test('Context 关闭后 ensurePage 按原选项重建', async () => {
  const contexts: Array<BrowserContext & { emitClose(): void }> = [];
  NewContextMock.mockImplementation(async () => {
    const context = mockContext();
    contexts.push(context);
    return context;
  });
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({
    proxy: { host: '1.2.3.4', port: 8080 },
  });
  contexts[0]?.emitClose();
  await session.ensurePage();

  expect(NewContextMock).toHaveBeenCalledTimes(2);
  expect(NewContextMock).toHaveBeenLastCalledWith(
    expect.anything(),
    expect.objectContaining({
      proxy: { server: 'http://1.2.3.4:8080' },
    }),
  );
  await session.close();
});

test('session.close 之后 ensurePage 抛错', async () => {
  NewContextMock.mockResolvedValue(mockContext());
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  await session.close();
  await expect(session.ensurePage()).rejects.toThrow(i18n.t('session_ended'));
});

test('session.close 释放名额，之后 ensurePage 抛错', async () => {
  const context = mockContext();
  NewContextMock.mockResolvedValue(context);
  const Ctor = createCamoufoxService({ logger, headless: true, maxConcurrent: 1 });
  stubLaunch(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  await session.close();
  expect(context.close).toHaveBeenCalled();
  expect(await services.browser.getStats()).toMatchObject({ active: 0, waiting: 0 });
  await expect(session.ensurePage()).rejects.toThrow(i18n.t('session_ended'));
});

test('关停等待 session.close，不主动销毁会话', async () => {
  const context = mockContext();
  NewContextMock.mockResolvedValue(context);
  const browserClose = vi.fn(async () => {});
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser({ close: browserClose }));

  const service = new Ctor();
  await (service as unknown as { onInit(): Promise<void> }).onInit();
  const session = await service.createSession({});
  vi.mocked(logger.warn).mockClear();

  let destroySettled = false;
  const pending = (service as unknown as { onDestroy(): Promise<void> })
    .onDestroy()
    .then(() => {
      destroySettled = true;
    });
  await sleep(30);
  expect(destroySettled).toBe(false);
  expect(context.close).not.toHaveBeenCalled();
  expect(browserClose).not.toHaveBeenCalled();

  await session.close();
  await pending;
  await session.close();

  expect(context.close).toHaveBeenCalledTimes(1);
  expect(browserClose).toHaveBeenCalled();
  expect(logger.warn).not.toHaveBeenCalledWith(i18n.t('session_unknown'));
  expect(service.getStats()).toMatchObject({ active: 0 });
});

test('关停时等待进行中的 withPage，不主动关 Browser', async () => {
  NewContextMock.mockResolvedValue(mockContext());
  const browserClose = vi.fn(async () => {});
  const Ctor = createCamoufoxService({ logger, headless: true });
  stubLaunch(Ctor, async () => mockBrowser({ close: browserClose }));

  const service = new Ctor();
  await (service as unknown as { onInit(): Promise<void> }).onInit();

  let finish!: () => void;
  const job = service.withPage(
    {},
    () =>
      new Promise((resolve) => {
        finish = () => resolve('ok');
      }),
  );
  await sleep(20);

  let destroySettled = false;
  const pending = (service as unknown as { onDestroy(): Promise<void> })
    .onDestroy()
    .then(() => {
      destroySettled = true;
    });
  await sleep(30);
  expect(destroySettled).toBe(false);
  expect(browserClose).not.toHaveBeenCalled();

  finish();
  await expect(job).resolves.toBe('ok');
  await pending;
  expect(browserClose).toHaveBeenCalled();
});
