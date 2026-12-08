import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { openWaitlist, waitlistHandler } from './waitlist.mjs';
import { docsUrl, pageForPath } from '../src/site-pages.mjs';

const development = process.argv.includes('--dev');
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? (development ? '127.0.0.1' : '0.0.0.0');
const dist = resolve(import.meta.dirname, '../dist');
const dbPath = process.env.WAITLIST_DB_PATH ?? resolve(import.meta.dirname, '../data/waitlist.sqlite');
const waitlist = openWaitlist(dbPath);
const api = waitlistHandler(waitlist);
const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.ico', 'image/x-icon'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.xml', 'application/xml; charset=utf-8'],
]);
let vite;

const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    if (pathname.startsWith('/api/')) return await api(request, response, pathname);
    if (pathname === '/docs' || pathname === '/docs/') {
      return response.writeHead(302, { Location: docsUrl }).end();
    }
    if (vite) return vite.middlewares(request, response);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    }
    const page = pageForPath(pathname);
    if (page && pathname !== page.path) {
      return response.writeHead(308, { Location: page.path }).end();
    }
    const file = page
      ? resolve(dist, '.' + page.path, 'index.html')
      : resolve(dist, '.' + decodeURIComponent(pathname));
    if (!file.startsWith(dist + sep)) return response.writeHead(404).end();
    const info = await stat(file).catch(() => null);
    if (!info?.isFile()) return response.writeHead(404).end('Not found.');
    response.writeHead(200, {
      'Content-Type': types.get(extname(file)) ?? 'application/octet-stream',
      'Content-Length': info.size,
      'Cache-Control': pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    if (request.method === 'HEAD') return response.end();
    createReadStream(file).on('error', () => response.destroy()).pipe(response);
  } catch {
    if (!response.headersSent) {
      response.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify({ message: 'Please try again shortly.' }));
    } else {
      response.destroy();
    }
  }
});

if (development) {
  const { createServer: createViteServer } = await import('vite');
  vite = await createViteServer({ server: { middlewareMode: true, hmr: { server } }, appType: 'spa' });
}

server.listen(port, host, () => console.log(`Friday site: http://${host}:${port}`));
