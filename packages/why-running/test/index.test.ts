import { expect, test } from 'vitest';
import { registerWhyRunning } from '../src';

test('registerWhyRunning 可重复调用且不抛错', () => {
  expect(() => registerWhyRunning({ delay: 10 })).not.toThrow();
  expect(() => registerWhyRunning({ delay: 20 })).not.toThrow();
});
