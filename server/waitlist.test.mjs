import { once } from 'node:events';
import { createServer } from 'node:http';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import test from 'node:test';
import { openWaitlist, waitlistHandler } from './waitlist.mjs';

test('validates and deduplicates signups, returns counts, and preserves rows across restarts', async (t) => {
  const folder = await mkdtemp(join(tmpdir(), 'friday-waitlist-test-'));
  const database = join(folder, 'waitlist.sqlite');
  const store = openWaitlist(database);
  const handler = waitlistHandler(store);
  const server = createServer((request, response) => handler(request, response, request.url));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    store.close();
    await rm(folder, { recursive: true });
  });
  const url = 'http://127.0.0.1:' + server.address().port + '/api/waitlist';

  const signup = (email) => fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, company: 'Example' }),
  });
  assert.equal((await signup('invalid')).status, 400);
  assert.deepEqual(await (await fetch(url + '/count')).json(), { count: 0 });
  assert.deepEqual(await (await signup('Demo@example.com')).json(), { count: 1 });
  assert.deepEqual(await (await signup('demo@example.com')).json(), { count: 1 });
  assert.equal((await fetch(url)).status, 405);
  const reopened = openWaitlist(database);
  try {
    assert.equal(reopened.count(), 1);
  } finally {
    reopened.close();
  }
});
