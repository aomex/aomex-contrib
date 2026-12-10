import { expect, test } from 'vitest';
import { resolveCamoufoxHeadless, toCamoufoxProxy } from '../src/utils';

test('toCamoufoxProxy：server', () => {
  expect(
    toCamoufoxProxy({ server: 'socks5://1.2.3.4:1080', username: 'u', password: 'p' }),
  ).toEqual({
    server: 'socks5://1.2.3.4:1080',
    username: 'u',
    password: 'p',
  });
});

test('toCamoufoxProxy：host+port 默认 http', () => {
  expect(toCamoufoxProxy({ host: '1.2.3.4', port: 8080 })).toEqual({
    server: 'http://1.2.3.4:8080',
  });
});

test('toCamoufoxProxy：protocol', () => {
  expect(toCamoufoxProxy({ host: '1.2.3.4', port: 1080, protocol: 'socks5' })).toEqual({
    server: 'socks5://1.2.3.4:1080',
  });
});

test('resolveCamoufoxHeadless 保持布尔值，不改成 virtual', () => {
  expect(resolveCamoufoxHeadless(true)).toBe(true);
  expect(resolveCamoufoxHeadless(false)).toBe(false);
});
