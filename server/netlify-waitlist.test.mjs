import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createWaitlistHandler } from '../netlify/functions/waitlist.mjs';
import { forwardWaitlistSignup } from '../netlify/lib/waitlist-notification.mjs';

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

function memoryStore() {
  const entries = new Map();
  return {
    entries,
    async setJSON(key, data, { onlyIfNew }) {
      if (onlyIfNew && entries.has(key)) return { modified: false };
      entries.set(key, data);
      return { modified: true };
    },
    async delete(key) { entries.delete(key); },
    async *list({ prefix }) {
      yield { blobs: [...entries.keys()].filter((key) => key.startsWith(prefix)) };
    },
  };
}

const production = { deploy: { published: true, context: 'production' } };

test('production sends one notification for a valid signup, even on repeat requests', async () => {
  const store = memoryStore();
  const notifications = [];
  const handle = createWaitlistHandler(() => store, async (signup) => { notifications.push(signup); });
  assert.equal((await handle(submit({ email: 'bad' }), production)).status, 400);
  const responses = await Promise.all([
    handle(submit({ email: 'first@example.com', company: 'Example & Co.' }), production),
    handle(submit({ email: 'FIRST@example.com', company: 'Example & Co.' }), production),
  ]);
  assert.ok(responses.every(({ status }) => status === 200));
  assert.equal(notifications.length, 1);
  assert.equal(notifications[0].email, 'first@example.com');
  assert.equal(notifications[0].company, 'Example & Co.');
  assert.deepEqual(await (await handle(request('/api/waitlist/count'), production)).json(), { count: 1 });
});

test('a notification failure preserves the signup and lets a retry notify', async () => {
  const store = memoryStore();
  let calls = 0;
  const handle = createWaitlistHandler(() => store, async () => {
    if (++calls === 1) throw new Error('private upstream details');
  });
  const result = await handle(submit({ email: 'test@example.com' }), production);
  assert.equal(result.status, 502);
  assert.doesNotMatch(await result.text(), /private upstream details/);
  assert.deepEqual(await (await handle(request('/api/waitlist/count'), production)).json(), { count: 1 });
  assert.equal((await handle(submit({ email: 'test@example.com' }), production)).status, 200);
  assert.equal(calls, 2);
});

test('preview signups never notify the owner', async () => {
  const handle = createWaitlistHandler(() => memoryStore(), async () => assert.fail('unexpected email'));
  assert.equal((await handle(submit({ email: 'preview@example.com' }), {
    deploy: { published: false, context: 'deploy-preview' },
  })).status, 200);
});

test('relay posts only to the fixed site and URL-encodes the form values', async () => {
  await forwardWaitlistSignup({ email: 'me+test@example.com', company: 'Example & Co.' }, async (url, init) => {
    assert.equal(url, 'https://fridaygate.com/');
    assert.equal(init.method, 'POST');
    assert.equal(init.redirect, 'manual');
    assert.equal(init.body.get('form-name'), 'fridaygate-waitlist');
    assert.equal(init.body.get('email'), 'me+test@example.com');
    assert.equal(init.body.get('company'), 'Example & Co.');
    return new Response(null, { status: 200 });
  });
  await assert.rejects(forwardWaitlistSignup({ email: 'test@example.com' }, async () =>
    new Response(null, { status: 302, headers: { location: 'https://other.example/' } })));
});
