import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createWaitlistHandler } from '../netlify/functions/waitlist.mjs';

function request(path, options) {
  return new Request(`https://fridaygate.example${path}`, options);
}

function submit(signup, headers = { 'Content-Type': 'application/json' }) {
  return request('/api/waitlist', { method: 'POST', headers, body: JSON.stringify(signup) });
}

test('Netlify waitlist validates, deduplicates, and exposes only a count across pages', async () => {
  const entries = new Map();
  const store = {
    async setJSON(key, data, options) {
      assert.match(key, /^signup\/[a-f0-9]{64}$/);
      assert.equal(options.onlyIfNew, true);
      if (!entries.has(key)) entries.set(key, data);
    },
    async *list({ prefix, paginate }) {
      assert.equal(paginate, true);
      for (const key of entries.keys()) if (key.startsWith(prefix)) yield { blobs: [{ key }] };
    },
  };
  const handle = createWaitlistHandler(() => store);
  assert.equal((await handle(submit({ email: 'invalid' }))).status, 400);
  assert.equal((await handle(submit({ email: 'a@example.com' }, {}))).status, 415);
  assert.equal((await handle(submit({ email: 'a@example.com', name: 'a'.repeat(4_096) }))).status, 413);
  assert.deepEqual(await (await handle(submit({ email: ' Test@Example.com ', name: 'Original' }))).json(), { count: 1 });
  assert.deepEqual(await (await handle(submit({ email: 'test@example.com', name: 'Overwrite' }))).json(), { count: 1 });
  assert.equal(entries.values().next().value.name, 'Original');
  assert.deepEqual(await (await handle(submit({ email: 'other@example.com' }))).json(), { count: 2 });
  const result = await handle(request('/api/waitlist/count'));
  assert.equal(result.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await result.json(), { count: 2 });
});

test('Netlify waitlist hides storage errors', async () => {
  const handle = createWaitlistHandler(() => { throw new Error('Private configuration'); });
  const result = await handle(request('/api/waitlist/count'));
  assert.equal(result.status, 503);
  assert.doesNotMatch(await result.text(), /Private configuration/);
});
