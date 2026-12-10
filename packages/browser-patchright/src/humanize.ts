import {
  createCursor,
  type ClickOptions,
  type CursorOptions,
  type Os,
} from '@jwriter20/myuri';
import type { BrowserContext, Page } from 'patchright';

export type { CursorOptions };

type Button = 'left' | 'right' | 'middle';

/** `click` 仍能写的选项。 */
export type HumanClickOptions = {
  /** 默认值：`'left'` */
  button?: Button;
  /** 默认值：`1` */
  clickCount?: number;
  /**
   * 按下到松开的毫秒数。不传则按人的按住时长取样。
   * `0` 表示立刻松开。
   */
  delay?: number;
  /**
   * 等待元素的毫秒数。这个 Service 的页面不传时跟 `defaultTimeout`（默认 `2 minutes`）。
   * `0` 表示不限制。
   */
  timeout?: number;
};

/** `dblclick` 仍能写的选项。 */
export type HumanDblclickOptions = {
  /** 默认值：`'left'` */
  button?: Button;
  /**
   * 按下到松开的毫秒数。不传则按人的按住时长取样。
   * `0` 表示立刻松开。
   */
  delay?: number;
  /**
   * 等待元素的毫秒数。这个 Service 的页面不传时跟 `defaultTimeout`（默认 `2 minutes`）。
   * `0` 表示不限制。
   */
  timeout?: number;
};

/** `hover`、`fill`、`type`、`dragAndDrop`、`scroll` 仍能写的选项。 */
export type HumanTimeoutOptions = {
  /**
   * 等待元素的毫秒数。这个 Service 的页面不传时跟 `defaultTimeout`（默认 `2 minutes`）。
   * `0` 表示不限制。
   */
  timeout?: number;
};

type MouseClickOptions = Pick<HumanClickOptions, 'button' | 'clickCount' | 'delay'>;
type MouseDblclickOptions = Pick<HumanDblclickOptions, 'button' | 'delay'>;

/**
 * 人类化光标。方法名和参数位置按 Playwright：
 * `click` / `dblclick` / `hover` / `fill` / `type` / `dragAndDrop` 与 `page` 上的同名方法一致，
 * `mouse.move` / `mouse.click` 与 `page.mouse` 一致，`keyboard.type` / `keyboard.insertText` 与 `page.keyboard` 一致。
 * `delay` 转成 myuri 的按住时长，不传则按人的按住时长取样。`type` 不接受按键间隔。
 * 不传 `timeout` 时，这个 Service 的页面跟 Context 的 `defaultTimeout`。
 */
export type HumanCursor = {
  click(selector: string, options?: HumanClickOptions): Promise<void>;
  dblclick(selector: string, options?: HumanDblclickOptions): Promise<void>;
  hover(selector: string, options?: HumanTimeoutOptions): Promise<void>;
  fill(selector: string, value: string, options?: HumanTimeoutOptions): Promise<void>;
  type(selector: string, text: string, options?: HumanTimeoutOptions): Promise<void>;
  dragAndDrop(
    source: string,
    target: string,
    options?: HumanTimeoutOptions,
  ): Promise<void>;
  /** 用滚轮把元素滚进视口。选项只保留 `timeout`。 */
  scroll(selector: string, options?: HumanTimeoutOptions): Promise<void>;
  mouse: {
    move(x: number, y: number): Promise<void>;
    click(x: number, y: number, options?: MouseClickOptions): Promise<void>;
    dblclick(x: number, y: number, options?: MouseDblclickOptions): Promise<void>;
  };
  keyboard: {
    type(text: string): Promise<void>;
    insertText(text: string): Promise<void>;
  };
  getSeed(): number;
  dispose(): Promise<void>;
};

function hostOs(): Os {
  if (process.platform === 'darwin') return 'macos';
  if (process.platform === 'win32') return 'windows';
  return 'linux';
}

function toClickOptions(options?: {
  button?: HumanClickOptions['button'];
  clickCount?: number;
  delay?: number;
  timeout?: number;
}): ClickOptions | undefined {
  if (!options) return undefined;
  const click: ClickOptions = {};
  if (options.button !== undefined) click.button = options.button;
  if (options.clickCount !== undefined) click.clickCount = options.clickCount;
  if (options.delay !== undefined) click.holdMs = options.delay;
  if (options.timeout !== undefined) click.timeout = options.timeout;
  return click;
}

function toTimeout(options?: HumanTimeoutOptions): { timeout: number } | undefined {
  if (options?.timeout === undefined) return undefined;
  return { timeout: options.timeout };
}

/**
 * 用 [myuri](https://github.com/JWriter20/Myuri) 建一个人类化光标。
 * 不改写 `page.mouse` / `locator.click`。`os` 默认跟随本机系统。
 */
const humanPage = Symbol();

/** 在 Page 上挂懒加载的 `human`。同一页面只挂一次，关闭时 `dispose()`。 */
function attachHumanCursor<T extends Page>(
  page: T,
  options?: CursorOptions,
): T & { readonly human: HumanCursor } {
  const tagged = page as T & {
    [humanPage]?: true;
    readonly human: HumanCursor;
  };
  if (tagged[humanPage]) return tagged;

  let cursor: HumanCursor | undefined;
  Object.defineProperty(page, humanPage, { value: true });
  Object.defineProperty(page, 'human', {
    enumerable: true,
    configurable: true,
    get() {
      cursor ??= createHumanCursor(page, options);
      return cursor;
    },
  });
  page.once('close', () => {
    void cursor?.dispose();
  });
  return tagged;
}

/**
 * 不传动作 `timeout` 时用这个毫秒数。
 * 调用方在 `defaults` 里写了 `timeout` 时以调用方为准。
 */
function withActionTimeout(
  options: CursorOptions | undefined,
  timeout: number,
): CursorOptions {
  const defaults = options?.defaults;
  return {
    ...options,
    defaults: {
      ...defaults,
      move: { timeout, ...defaults?.move },
      click: { timeout, ...defaults?.click },
      scroll: { timeout, ...defaults?.scroll },
      type: { timeout, ...defaults?.type },
    },
  };
}

/** 这个 Context 之后出现的 Page（含 `newPage`、`ensurePage` 和弹出页）都带 `page.human`。 */
export function installHumanCursor(
  context: BrowserContext,
  options?: CursorOptions,
  defaultTimeout?: number,
): void {
  const cursorOptions =
    defaultTimeout == null ? options : withActionTimeout(options, defaultTimeout);
  const attach = (page: Page) => attachHumanCursor(page, cursorOptions);
  context.on('page', attach);
  const original = context.newPage.bind(context);
  context.newPage = async () => attach(await original());
}

export function createHumanCursor(page: Page, options?: CursorOptions): HumanCursor {
  const cursor = createCursor(page, {
    os: hostOs(),
    ...options,
  });

  return {
    async click(selector, clickOptions) {
      await cursor.click(selector, toClickOptions(clickOptions));
    },
    async dblclick(selector, clickOptions) {
      await cursor.click(selector, { ...toClickOptions(clickOptions), clickCount: 2 });
    },
    async hover(selector, moveOptions) {
      await cursor.move(selector, toTimeout(moveOptions));
    },
    async fill(selector, value, fillOptions) {
      await cursor.type(value, selector, {
        clearExisting: true,
        ...toTimeout(fillOptions),
      });
    },
    async type(selector, text, typeOptions) {
      await cursor.type(text, selector, toTimeout(typeOptions));
    },
    async dragAndDrop(source, target, dragOptions) {
      await cursor.drag(source, target, toTimeout(dragOptions));
    },
    async scroll(selector, scrollOptions) {
      await cursor.scroll(selector, toTimeout(scrollOptions));
    },
    mouse: {
      async move(x, y) {
        await cursor.moveTo({ x, y });
      },
      async click(x, y, clickOptions) {
        await cursor.moveTo({ x, y });
        await cursor.click(undefined, toClickOptions(clickOptions));
      },
      async dblclick(x, y, clickOptions) {
        await cursor.moveTo({ x, y });
        await cursor.click(undefined, { ...toClickOptions(clickOptions), clickCount: 2 });
      },
    },
    keyboard: {
      async type(text) {
        await cursor.type(text);
      },
      async insertText(text) {
        await cursor.paste(text);
      },
    },
    getSeed: () => cursor.getSeed(),
    dispose: () => cursor.dispose(),
  };
}
