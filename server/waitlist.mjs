import { DatabaseSync } from 'node:sqlite';
import { chmodSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { MAX_WAITLIST_BODY_BYTES, parseWaitlistSignup } from './waitlist-validation.mjs';

export function openWaitlist(path) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  if (path !== ':memory:') chmodSync(path, 0o600);
  db.exec(`
    CREATE TABLE IF NOT EXISTS signups (
      email TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      company TEXT NOT NULL,
      role TEXT NOT NULL,
      signed_up_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
  const insert = db.prepare(
    'INSERT INTO signups (email, name, company, role) VALUES (?, ?, ?, ?) ON CONFLICT(email) DO NOTHING',
  );
  const count = db.prepare('SELECT count(*) AS count FROM signups');
  return {
    add({ email, name, company, role }) {
      insert.run(email, name, company, role);
      return count.get().count;
    },
    count: () => count.get().count,
    close: () => db.close(),
  };
}

export function waitlistHandler(store) {
  return async (request, response, pathname) => {
    if (request.method === 'GET' && pathname === '/api/waitlist/count') {
      return json(response, 200, { count: store.count() });
    }
    if (pathname !== '/api/waitlist') return json(response, 404, { message: 'Not found.' });
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST');
      return json(response, 405, { message: 'Method not allowed.' });
    }
    if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
      return json(response, 415, { message: 'Please submit the waitlist form.' });
    }

    let length = 0;
    const chunks = [];
    for await (const chunk of request) {
      length += chunk.length;
      if (length <= MAX_WAITLIST_BODY_BYTES) chunks.push(chunk);
    }
    if (length > MAX_WAITLIST_BODY_BYTES) return json(response, 413, { message: 'The submission is too large.' });

    const { signup, error } = parseWaitlistSignup(Buffer.concat(chunks).toString('utf8'));
    if (error) return json(response, 400, { message: error });
    return json(response, 200, { count: store.add(signup) });
  };
}

function json(response, status, data) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify(data));
}
