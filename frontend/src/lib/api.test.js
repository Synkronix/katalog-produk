import { test } from 'node:test';
import assert from 'node:assert/strict';
import { api } from './api.js';

test('api handles 4xx/5xx errors', async () => {
  globalThis.fetch = async () => ({
    ok: false,
    status: 404,
    statusText: 'Not Found',
    json: async () => ({ message: 'Not found' })
  });

  try {
    await api('/bad');
    assert.fail('Should have thrown error');
  } catch (err) {
    assert.strictEqual(err.status, 404);
    assert.strictEqual(err.message, 'Not found');
  }
});

test('api handles 204 success', async () => {
  globalThis.fetch = async () => ({
    status: 204
  });

  const res = await api('/delete');
  assert.strictEqual(res, null);
});

test('api sends Auth header only if token provided', async () => {
  let capturedHeaders;
  globalThis.fetch = async (url, options) => {
    capturedHeaders = options.headers;
    return {
      ok: true,
      json: async () => ({})
    };
  };

  await api('/test', { token: 'secret' });
  assert.strictEqual(capturedHeaders['Authorization'], 'Bearer secret');

  await api('/test');
  assert.ok(!capturedHeaders['Authorization']);
});
