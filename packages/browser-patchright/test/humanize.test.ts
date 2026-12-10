import { expect, test, vi } from 'vitest';
import type { Page } from 'patchright';

const cursor = {
  moveTo: vi.fn(async () => {}),
  move: vi.fn(async () => {}),
  click: vi.fn(async () => {}),
  type: vi.fn(async () => {}),
  drag: vi.fn(async () => {}),
  scroll: vi.fn(async () => {}),
  paste: vi.fn(async () => {}),
  getSeed: vi.fn(() => 7),
  dispose: vi.fn(async () => {}),
};

const createCursor = vi.fn((_page?: unknown, _options?: unknown) => cursor);

vi.mock('@jwriter20/myuri', () => ({
  createCursor: (page: unknown, options?: unknown) => createCursor(page, options),
}));

const { createHumanCursor } = await import('../src/humanize');

test('createHumanCursor 把 page 交给 myuri，并带上本机 os', () => {
  const page = {} as Page;
  createHumanCursor(page, { seed: 7 });
  expect(createCursor).toHaveBeenCalledWith(
    page,
    expect.objectContaining({
      seed: 7,
      os:
        process.platform === 'darwin'
          ? 'macos'
          : process.platform === 'win32'
            ? 'windows'
            : 'linux',
    }),
  );
});

test('createHumanCursor 允许覆盖 os', () => {
  const page = {} as Page;
  createHumanCursor(page, { os: 'macos' });
  expect(createCursor).toHaveBeenLastCalledWith(
    page,
    expect.objectContaining({ os: 'macos' }),
  );
});

test('原生参数转给 myuri', async () => {
  const page = {} as Page;
  const human = createHumanCursor(page);

  await human.click('#submit', {
    button: 'left',
    clickCount: 2,
    delay: 15,
    timeout: 1000,
  });
  expect(cursor.click).toHaveBeenLastCalledWith('#submit', {
    button: 'left',
    clickCount: 2,
    holdMs: 15,
    timeout: 1000,
  });

  await human.dblclick('#submit', { delay: 5, timeout: 9 });
  expect(cursor.click).toHaveBeenLastCalledWith('#submit', {
    clickCount: 2,
    holdMs: 5,
    timeout: 9,
  });

  await human.hover('#submit', { timeout: 3 });
  expect(cursor.move).toHaveBeenLastCalledWith('#submit', { timeout: 3 });

  await human.type('#email', 'a@b.c', { timeout: 500 });
  expect(cursor.type).toHaveBeenLastCalledWith('a@b.c', '#email', { timeout: 500 });

  await human.fill('#email', 'a@b.c', { timeout: 500 });
  expect(cursor.type).toHaveBeenLastCalledWith('a@b.c', '#email', {
    clearExisting: true,
    timeout: 500,
  });

  await human.dragAndDrop('#from', '#to', { timeout: 4 });
  expect(cursor.drag).toHaveBeenLastCalledWith('#from', '#to', { timeout: 4 });

  await human.scroll('#footer', { timeout: 10 });
  expect(cursor.scroll).toHaveBeenLastCalledWith('#footer', { timeout: 10 });

  await human.mouse.move(1, 2);
  expect(cursor.moveTo).toHaveBeenLastCalledWith({ x: 1, y: 2 });

  await human.mouse.click(3, 4, { button: 'right', delay: 8 });
  expect(cursor.moveTo).toHaveBeenLastCalledWith({ x: 3, y: 4 });
  expect(cursor.click).toHaveBeenLastCalledWith(undefined, {
    button: 'right',
    holdMs: 8,
  });

  await human.mouse.dblclick(5, 6, { button: 'middle', delay: 2 });
  expect(cursor.click).toHaveBeenLastCalledWith(undefined, {
    button: 'middle',
    clickCount: 2,
    holdMs: 2,
  });

  await human.keyboard.type('hi');
  expect(cursor.type).toHaveBeenLastCalledWith('hi');

  await human.keyboard.insertText('yo');
  expect(cursor.paste).toHaveBeenLastCalledWith('yo');
});
