import { createHash } from 'node:crypto';
import { getDeployStore, getStore } from '@netlify/blobs';
import { MAX_WAITLIST_BODY_BYTES, parseWaitlistSignup } from '../../server/waitlist-validation.mjs';
import { forwardWaitlistSignup } from '../lib/waitlist-notification.mjs';

function response(status, data, headers = {}) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  });
}

async function countSignups(store) {
  let count = 0;
  for await (const page of store.list({ prefix: 'signup/', paginate: true })) count += page.blobs.length;
  return count;
}

async function readBoundedBody(request) {
  if (Number(request.headers.get('content-length')) > MAX_WAITLIST_BODY_BYTES) return null;
  if (!request.body) return '';
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) return text + decoder.decode();
    bytes += value.byteLength;
    if (bytes > MAX_WAITLIST_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

export function createWaitlistHandler(resolveStore, notify) {
  return async (request, context) => {
    const { pathname } = new URL(request.url);
    try {
      if (pathname === '/api/waitlist/count') {
        if (request.method !== 'GET') return response(405, { message: 'Method not allowed.' }, { Allow: 'GET' });
        return response(200, { count: await countSignups(resolveStore(context)) });
      }
      if (pathname !== '/api/waitlist') return response(404, { message: 'Not found.' });
      if (request.method !== 'POST') return response(405, { message: 'Method not allowed.' }, { Allow: 'POST' });
      if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
        return response(415, { message: 'Please submit the waitlist form.' });
      }
      const body = await readBoundedBody(request);
      if (body === null) return response(413, { message: 'The submission is too large.' });
      const { signup, error } = parseWaitlistSignup(body);
      if (error) return response(400, { message: error });

      const id = createHash('sha256').update(signup.email).digest('hex');
      const store = resolveStore(context);
      await store.setJSON(`signup/${id}`, { ...signup, signedUpAt: new Date().toISOString() }, { onlyIfNew: true });
      if (notify && isPublishedProduction(context)) {
        const receipt = `notification/${id}`;
        // Reserve before forwarding so refreshes and concurrent submissions do not
        // notify the owner repeatedly. Store a receipt without any contact fields.
        if ((await store.setJSON(receipt, true, { onlyIfNew: true })).modified) {
          try {
            await notify(signup);
          } catch {
            await store.delete(receipt);
            return response(502, { message: 'Your signup was saved, but the notification could not be sent. Please try again.' });
          }
        }
      }
      return response(200, { count: await countSignups(store) });
    } catch {
      // Do not expose storage errors or log waitlist submissions.
      return response(503, { message: 'The waitlist is temporarily unavailable. Please try again.' });
    }
  };
}

function isPublishedProduction(context) {
  return context?.deploy?.published && context.deploy.context === 'production';
}

export default createWaitlistHandler(
  (context) => isPublishedProduction(context)
    ? getStore({ name: 'friday-waitlist', consistency: 'strong' })
    : getDeployStore({ name: 'friday-waitlist-preview', consistency: 'strong' }),
  forwardWaitlistSignup,
);

export const config = { path: ['/api/waitlist', '/api/waitlist/count'] };
