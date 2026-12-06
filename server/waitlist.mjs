import { DatabaseSync } from 'node:sqlite';
import { chmodSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const maxBodyBytes = 4_096;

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
      if (length <= maxBodyBytes) chunks.push(chunk);
    }
    if (length > maxBodyBytes) return json(response, 413, { message: 'The submission is too large.' });

    let values;
    try {
      values = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      return json(response, 400, { message: 'The submission could not be read.' });
    }

    const fields = ['email', 'name', 'company', 'role'];
    if (!values || typeof values !== 'object' || Array.isArray(values)
        || fields.some((field) => values[field] != null && typeof values[field] !== 'string')) {
      return json(response, 400, { message: 'Please check the form fields.' });
    }
    const { email, name, company, role } = Object.fromEntries(
      fields.map((field) => [field, (values[field] ?? '').trim()]),
    );
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json(response, 400, { message: 'Please enter a valid email address.' });
    }
    if ([name, company, role].some((value) => value.length > 160)) {
      return json(response, 400, { message: 'Use 160 characters or fewer for each optional field.' });
    }
    return json(response, 200, { count: store.add({ email: email.toLowerCase(), name, company, role }) });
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
