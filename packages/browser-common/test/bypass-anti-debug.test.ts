import { expect, test } from 'vitest';
import { buildBypassAntiDebugScript, resolveBypassAntiDebug } from '../src';

test('resolveBypassAntiDebug：未传 / false / 全 false → null', () => {
  expect(resolveBypassAntiDebug(undefined)).toBeNull();
  expect(resolveBypassAntiDebug(false)).toBeNull();
  expect(
    resolveBypassAntiDebug({
      consoleClear: false,
      consoleTable: false,
      consoleLog: false,
      debugger: false,
      iframeConsole: false,
    }),
  ).toBeNull();
});

test('resolveBypassAntiDebug：true / 空对象全开', () => {
  const allOn = {
    consoleClear: true,
    consoleTable: true,
    consoleLog: true,
    debugger: true,
    iframeConsole: true,
  };
  expect(resolveBypassAntiDebug(true)).toEqual(allOn);
  expect(resolveBypassAntiDebug({})).toEqual(allOn);
});

test('resolveBypassAntiDebug：对象按项 opt-out', () => {
  expect(resolveBypassAntiDebug({ consoleLog: false })).toEqual({
    consoleClear: true,
    consoleTable: true,
    consoleLog: false,
    debugger: true,
    iframeConsole: true,
  });
});

test('buildBypassAntiDebugScript 只拼接开启的能力', () => {
  const onlyDebugger = buildBypassAntiDebugScript({
    consoleClear: false,
    consoleTable: false,
    consoleLog: false,
    debugger: true,
    iframeConsole: false,
  });
  expect(onlyDebugger).toContain('Prevented debugger');
  expect(onlyDebugger).not.toContain('Prevented clear');
  expect(onlyDebugger).not.toContain('Redacted table');
  expect(onlyDebugger).not.toContain('Redacted Function');
  expect(onlyDebugger).not.toContain('contentWindow.window.console');

  const onlyClear = buildBypassAntiDebugScript({
    consoleClear: true,
    consoleTable: false,
    consoleLog: false,
    debugger: false,
    iframeConsole: false,
  });
  expect(onlyClear).toContain('Prevented clear');
  expect(onlyClear).not.toContain('Prevented debugger');
});
