import { combineServices, internalDestroyServices, sleep } from '@aomex/common';
import { afterEach, expect, test, vi } from 'vitest';
import { chromium, type Browser, type BrowserContext, type Page } from 'patchright';
import type { Logger } from '@aomex/logger';
import {
  BrowserSession,
  createPatchrightService,
  i18n,
  type PatchrightServiceCtor,
} from '../src';

const logger = { warn: vi.fn() } as unknown as Logger;

afterEach(async () => {
  vi.restoreAllMocks();
  await internalDestroyServices();
});

function mockBrowser(overrides?: {
  newContext?: Browser['newContext'];
  close?: () => Promise<void>;
  isConnected?: () => boolean;
}): Browser {
  return {
    isConnected: overrides?.isConnected ?? (() => true),
    version: () => '129.0.0.0',
    newContext: overrides?.newContext ?? (async () => mockContext()),
    close: overrides?.close ?? (async () => {}),
    process: () => null,
  } as unknown as Browser;
}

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

function mockContext(page: Page = mockPage()): BrowserContext {
  return {
    setDefaultTimeout: vi.fn(),
    setDefaultNavigationTimeout: vi.fn(),
    addCookies: vi.fn(async () => {}),
    addInitScript: vi.fn(async () => {}),
    newPage: vi.fn(async () => page),
    close: vi.fn(async () => {}),
    once: vi.fn(),
  } as unknown as BrowserContext;
}

/** 测试注入：spy 受保护的 `launchBrowser`，须在 `combineServices` 之前调用 */
function stubLaunchBrowser(Ctor: PatchrightServiceCtor, impl: () => Promise<Browser>) {
  return vi
    .spyOn(
      Ctor.prototype as unknown as { launchBrowser: () => Promise<Browser> },
      'launchBrowser',
    )
    .mockImplementation(impl);
}

test('getStats 返回并发与连接状态', async () => {
  const Ctor = createPatchrightService({ logger, headless: true, maxConcurrent: 1 });
  stubLaunchBrowser(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  expect(await services.browser.getStats()).toEqual({
    active: 0,
    waiting: 0,
    connected: true,
  });

  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });

  const first = services.browser.withPage({}, async () => {
    await gate;
    return 'ok';
  });
  await sleep(10);
  const second = services.browser.withPage({}, async () => 'queued');
  await sleep(10);

  expect(await services.browser.getStats()).toEqual({
    active: 1,
    waiting: 1,
    connected: true,
  });

  release();
  await Promise.all([first, second]);
});

test('onInit 启动失败时关掉已经拉起的 Xvfb', async () => {
  const Ctor = createPatchrightService({ logger, headless: true });
  const release = vi.spyOn(
    Ctor.prototype as unknown as { releaseDisplay(): void },
    'releaseDisplay',
  );
  stubLaunchBrowser(Ctor, async () => {
    throw new Error('launch failed');
  });

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await expect(services.browser.getStats()).rejects.toThrow('launch failed');
  expect(release).toHaveBeenCalledTimes(1);
});

test('onInit 启动 Browser；多次 withPage 只 launch 一次', async () => {
  const launched: Browser[] = [];
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () => {
    const browser = mockBrowser();
    launched.push(browser);
    return browser;
  });

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await services.browser.withPage({}, async () => 'a');
  await services.browser.withPage({}, async () => 'b');
  expect(launched).toHaveLength(1);
});

test('withPage 注入 proxy，结束后关闭 Context', async () => {
  const contextClose = vi.fn(async () => {});
  let createdContext: BrowserContext | undefined;
  const newContext = vi.fn(async () => {
    const ctx = mockContext();
    (ctx as unknown as { close: typeof contextClose }).close = contextClose;
    createdContext = ctx;
    return ctx;
  });

  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () => mockBrowser({ newContext }));

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const result = await services.browser.withPage(
    {
      proxy: {
        host: '1.2.3.4',
        port: 8080,
        username: 'u',
        password: 'p',
      },
      extraHTTPHeaders: { 'X-Test': '1' },
      userAgent: 'custom-ua',
    },
    async () => 'ok',
  );

  expect(result).toBe('ok');
  expect(createdContext?.addInitScript).not.toHaveBeenCalled();
  expect(newContext).toHaveBeenCalledWith(
    expect.objectContaining({
      proxy: { server: 'http://1.2.3.4:8080', username: 'u', password: 'p' },
      ignoreHTTPSErrors: true,
      extraHTTPHeaders: { 'X-Test': '1' },
      userAgent: 'custom-ua',
    }),
  );
  expect(contextClose).toHaveBeenCalled();
});

test('bypassAntiDebug 对象模式可按项关闭，且不传入 newContext', async () => {
  let createdContext: BrowserContext | undefined;
  const newContext = vi.fn(async () => {
    const ctx = mockContext();
    createdContext = ctx;
    return ctx;
  });

  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () => mockBrowser({ newContext }));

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

  expect(newContext).toHaveBeenCalledWith(
    expect.not.objectContaining({ bypassAntiDebug: expect.anything() }),
  );
  const script = vi.mocked(createdContext!.addInitScript).mock.calls[0]?.[0];
  expect(script).toContain('Prevented debugger');
  expect(script).not.toContain('Prevented clear');
});

test('Browser 断开后 withPage 抛错', async () => {
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () => mockBrowser({ isConnected: () => false }));

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await expect(services.browser.withPage({}, async () => 'x')).rejects.toThrow(
    i18n.t('browser_not_ready'),
  );
});

test('idleTimeout 空闲后关闭，再次 withPage 会重新 launch', async () => {
  const launched: Browser[] = [];
  const closed: Browser[] = [];

  const Ctor = createPatchrightService({ logger, headless: true, idleTimeout: 40 });
  stubLaunchBrowser(Ctor, async () => {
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

test('withPage 进行中不会被 idleTimeout 关掉', async () => {
  const launched: Browser[] = [];
  const closed: Browser[] = [];

  const Ctor = createPatchrightService({ logger, headless: true, idleTimeout: 30 });
  stubLaunchBrowser(Ctor, async () => {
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

  const result = await services.browser.withPage({}, async () => {
    await sleep(80);
    return 'ok';
  });

  expect(result).toBe('ok');
  expect(launched).toHaveLength(1);
  expect(closed).toHaveLength(0);
});

test('maxConcurrent 限制同时 withPage 数量，超出排队', async () => {
  let concurrent = 0;
  let maxSeen = 0;

  const Ctor = createPatchrightService({ logger, headless: true, maxConcurrent: 2 });
  stubLaunchBrowser(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const run = () =>
    services.browser.withPage({}, async () => {
      concurrent += 1;
      maxSeen = Math.max(maxSeen, concurrent);
      await sleep(40);
      concurrent -= 1;
      return 'ok';
    });

  await Promise.all([run(), run(), run(), run()]);
  expect(maxSeen).toBe(2);
});

test('launch 不把进程信号交给 Patchright', async () => {
  const launch = vi.spyOn(chromium, 'launch').mockResolvedValue(mockBrowser());
  const Ctor = createPatchrightService({
    logger,
    headless: true,
    launch: { args: ['--test-flag'] },
  });

  const services = await combineServices({
    browser: async () => Ctor,
  });
  await services.browser.getStats();

  expect(launch).toHaveBeenCalledWith(
    expect.objectContaining({
      channel: 'chrome',
      headless: true,
      handleSIGINT: false,
      handleSIGTERM: false,
      handleSIGHUP: false,
      args: expect.arrayContaining(['--test-flag']),
    }),
  );
});

test('maxConcurrent 非法值抛错', () => {
  expect(() =>
    createPatchrightService({ logger, headless: true, maxConcurrent: 0 }),
  ).toThrow(i18n.t('max_concurrent_invalid'));
  expect(() =>
    createPatchrightService({ logger, headless: true, maxConcurrent: 1.5 }),
  ).toThrow(i18n.t('max_concurrent_invalid'));
});

test('createSession 长期持有；session.close 后释放名额', async () => {
  const contextClose = vi.fn(async () => {});
  const Ctor = createPatchrightService({ logger, headless: true, maxConcurrent: 1 });
  stubLaunchBrowser(Ctor, async () =>
    mockBrowser({
      newContext: async () => {
        const ctx = mockContext();
        (ctx as unknown as { close: typeof contextClose }).close = contextClose;
        return ctx;
      },
    }),
  );

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  expect(await services.browser.getStats()).toEqual({
    active: 1,
    waiting: 0,
    connected: true,
  });

  let queuedStarted = false;
  const queued = services.browser.withPage({}, async () => {
    queuedStarted = true;
    return 'queued';
  });
  await sleep(20);
  expect(queuedStarted).toBe(false);

  await session.close();
  expect(contextClose).toHaveBeenCalled();
  expect(await queued).toBe('queued');
  expect(queuedStarted).toBe(true);
});

test('session.close 重复调用会警告', async () => {
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  await session.close();
  await session.close();
  expect(logger.warn).toHaveBeenCalledWith(i18n.t('session_unknown'));
  expect(await services.browser.getStats()).toMatchObject({ active: 0 });
});

test('createSession 创建中途失败时关闭 Context 并释放名额', async () => {
  const contextClose = vi.fn(async () => {});
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () =>
    mockBrowser({
      newContext: async () => {
        const ctx = mockContext();
        (ctx as unknown as { close: typeof contextClose }).close = contextClose;
        (ctx as unknown as { newPage: () => Promise<never> }).newPage = async () => {
          throw new Error('newPage failed');
        };
        return ctx;
      },
    }),
  );

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await expect(services.browser.createSession({})).rejects.toThrow('newPage failed');
  expect(contextClose).toHaveBeenCalled();
  expect(await services.browser.getStats()).toMatchObject({ active: 0, waiting: 0 });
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
  const contextClose = vi.fn(async () => {});
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () =>
    mockBrowser({
      newContext: async () => {
        const ctx = mockContext();
        (ctx as unknown as { close: typeof contextClose }).close = contextClose;
        (ctx.addCookies as ReturnType<typeof vi.fn>).mockRejectedValue(
          new Error('bad cookies'),
        );
        return ctx;
      },
    }),
  );

  const services = await combineServices({
    browser: async () => Ctor,
  });

  await expect(
    services.browser.createSession({ cookies: [sampleCookie] }),
  ).rejects.toThrow('bad cookies');
  expect(contextClose).toHaveBeenCalledTimes(1);
  expect(await services.browser.getStats()).toMatchObject({ active: 0, waiting: 0 });
});

test('createSession 持有期间不会被 idleTimeout 关掉', async () => {
  const closed: Browser[] = [];
  const Ctor = createPatchrightService({ logger, headless: true, idleTimeout: 40 });
  stubLaunchBrowser(Ctor, async () => {
    const browser = mockBrowser({
      close: async () => {
        closed.push(browser);
      },
    });
    return browser;
  });

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  await sleep(80);
  expect(closed).toHaveLength(0);

  await session.close();
  await sleep(80);
  expect(closed).toHaveLength(1);
});

test('session.close 与关停并发时不误报未知会话', async () => {
  const contextClose = vi.fn(async () => {});
  const browserClose = vi.fn(async () => {});
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () =>
    mockBrowser({
      close: browserClose,
      newContext: async () => {
        const ctx = mockContext();
        (ctx as unknown as { close: typeof contextClose }).close = contextClose;
        return ctx;
      },
    }),
  );

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  vi.mocked(logger.warn).mockClear();
  await Promise.all([session.close(), internalDestroyServices()]);

  expect(contextClose).toHaveBeenCalled();
  expect(browserClose).toHaveBeenCalled();
  expect(logger.warn).not.toHaveBeenCalledWith(i18n.t('session_unknown'));
});

test('关停等待 session.close，不主动销毁会话', async () => {
  const contextClose = vi.fn(async () => {});
  const browserClose = vi.fn(async () => {});
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () =>
    mockBrowser({
      close: browserClose,
      newContext: async () => {
        const ctx = mockContext();
        (ctx as unknown as { close: typeof contextClose }).close = contextClose;
        return ctx;
      },
    }),
  );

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
  expect(contextClose).not.toHaveBeenCalled();
  expect(browserClose).not.toHaveBeenCalled();

  await session.close();
  await pending;
  await session.close();

  expect(contextClose).toHaveBeenCalledTimes(1);
  expect(browserClose).toHaveBeenCalled();
  expect(logger.warn).not.toHaveBeenCalledWith(i18n.t('session_unknown'));
  expect(service.getStats()).toMatchObject({ active: 0 });
});

test('关停时等待进行中的 withPage，不主动关 Browser', async () => {
  const browserClose = vi.fn(async () => {});
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () => mockBrowser({ close: browserClose }));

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

function freshContext() {
  const pages: Array<Page & { emitClose(): void }> = [];
  const closeListeners: Array<() => void> = [];
  const context = {
    setDefaultTimeout: vi.fn(),
    setDefaultNavigationTimeout: vi.fn(),
    addCookies: vi.fn(async () => {}),
    addInitScript: vi.fn(async () => {}),
    newPage: vi.fn(async () => {
      const page = mockPage() as Page & { emitClose(): void };
      pages.push(page);
      return page;
    }),
    close: vi.fn(async () => {}),
    once(event: string, cb: () => void) {
      if (event === 'close') closeListeners.push(cb);
    },
    emitClose() {
      for (const cb of [...closeListeners]) cb();
    },
  };
  return { context: context as unknown as BrowserContext & { emitClose(): void }, pages };
}

test('createSession 返回 BrowserSession，Page 关闭后 ensurePage 在原 Context 新开', async () => {
  const made = freshContext();
  const Ctor = createPatchrightService({ logger, headless: true, maxConcurrent: 1 });
  stubLaunchBrowser(Ctor, async () =>
    mockBrowser({ newContext: async () => made.context }),
  );

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  expect(session).toBeInstanceOf(BrowserSession);
  expect(made.pages).toHaveLength(1);
  const first = made.pages[0];
  if (!first) throw new Error('missing page');
  first.emitClose();

  const page = await session.ensurePage();
  expect(made.pages).toHaveLength(2);
  expect(page).toBe(made.pages[1]);
  expect(session.page).toBe(page);
  expect(await services.browser.getStats()).toMatchObject({ active: 1, waiting: 0 });
  await session.close();
});

test('Context 关闭后 ensurePage 按原选项重建', async () => {
  const made: Array<ReturnType<typeof freshContext>> = [];
  const newContext = vi.fn(async () => {
    const next = freshContext();
    made.push(next);
    return next.context;
  });
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () => mockBrowser({ newContext }));

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({
    proxy: { host: '1.2.3.4', port: 8080 },
  });
  made[0]?.context.emitClose();
  await session.ensurePage();

  expect(newContext).toHaveBeenCalledTimes(2);
  expect(newContext).toHaveBeenLastCalledWith(
    expect.objectContaining({
      proxy: { server: 'http://1.2.3.4:8080' },
    }),
  );
  await session.close();
});

test('ensurePage 重建时 addCookies 失败会关闭新建的 Context', async () => {
  const made: Array<ReturnType<typeof freshContext>> = [];
  const newContext = vi.fn(async () => {
    const next = freshContext();
    if (made.length > 0) {
      (next.context.addCookies as ReturnType<typeof vi.fn>).mockRejectedValue(
        new Error('bad cookies'),
      );
    }
    made.push(next);
    return next.context;
  });
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () => mockBrowser({ newContext }));

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({ cookies: [sampleCookie] });
  made[0]?.context.emitClose();
  await expect(session.ensurePage()).rejects.toThrow('bad cookies');
  expect(made[1]?.context.close).toHaveBeenCalledTimes(1);
  expect(made[0]?.context.close).not.toHaveBeenCalled();
  expect(await services.browser.getStats()).toMatchObject({ active: 1 });
  await session.close();
});

test('session.close 之后 ensurePage 抛错', async () => {
  const Ctor = createPatchrightService({ logger, headless: true });
  stubLaunchBrowser(Ctor, async () => mockBrowser());

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  await session.close();
  await expect(session.ensurePage()).rejects.toThrow(i18n.t('session_ended'));
});

test('session.close 释放名额，之后 ensurePage 抛错', async () => {
  const contextClose = vi.fn(async () => {});
  const Ctor = createPatchrightService({ logger, headless: true, maxConcurrent: 1 });
  stubLaunchBrowser(Ctor, async () =>
    mockBrowser({
      newContext: async () => {
        const ctx = mockContext();
        (ctx as unknown as { close: typeof contextClose }).close = contextClose;
        return ctx;
      },
    }),
  );

  const services = await combineServices({
    browser: async () => Ctor,
  });

  const session = await services.browser.createSession({});
  await session.close();
  expect(contextClose).toHaveBeenCalled();
  expect(await services.browser.getStats()).toMatchObject({ active: 0, waiting: 0 });
  await expect(session.ensurePage()).rejects.toThrow(i18n.t('session_ended'));

  const next = services.browser.createSession({});
  await expect(next).resolves.toBeTruthy();
  await (await next).close();
});
