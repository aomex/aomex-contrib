import { expect, test } from 'vitest';
import { toPlaywrightProxy } from '../src';

test('toPlaywrightProxy：未传 / server 空白 → undefined', () => {
  expect(toPlaywrightProxy(undefined)).toBeUndefined();
  expect(toPlaywrightProxy({ server: '   ' })).toBeUndefined();
});

test('toPlaywrightProxy：server', () => {
  expect(
    toPlaywrightProxy({
      server: 'socks5://1.2.3.4:1080',
      username: 'u',
      password: 'p',
    }),
  ).toEqual({
    server: 'socks5://1.2.3.4:1080',
    username: 'u',
    password: 'p',
  });
  expect(toPlaywrightProxy({ server: ' http://1.1.1.1:9 ' })).toEqual({
    server: 'http://1.1.1.1:9',
  });
});

test('toPlaywrightProxy：host+port 默认 http，可指定 protocol', () => {
  expect(toPlaywrightProxy({ host: '1.2.3.4', port: 8080 })).toEqual({
    server: 'http://1.2.3.4:8080',
  });
  expect(toPlaywrightProxy({ host: '1.2.3.4', port: 1080, protocol: 'socks5' })).toEqual({
    server: 'socks5://1.2.3.4:1080',
  });
  expect(
    toPlaywrightProxy({ host: '1.2.3.4', port: 1080, protocol: 'socks5://' }),
  ).toEqual({
    server: 'socks5://1.2.3.4:1080',
  });
});
