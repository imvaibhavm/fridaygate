# Friday marketing website

The source for [fridaygate.com](https://fridaygate.com), separate from the Friday application and public documentation repositories. The landing page uses the original Friday React components and themes, including the animated diagrams and interactive console preview.

## Run locally

Requires Node.js 24 or newer.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4173. Changes in `src/components/friday/` and `src/index.css` reload automatically.

## Test and build

```sh
npm test
npm run test:seo
npm run build
npm start
```

The production server serves the built site and both waitlist endpoints. Set `PORT` and, if needed, `HOST` for your deployment. Set `WAITLIST_DB_PATH` to a file on a persistent volume for production. Only run multiple processes against a properly coordinated storage setup.

## Search indexing

The production build renders React to static HTML for the marketing homepage
and guides, then hydrates those pages in the browser. Keep public routes and
their metadata in `src/site-pages.mjs`. The same list generates the canonical
URLs and `dist/sitemap.xml`. `dist/robots.txt` points to the public sitemap.
Only canonical public marketing pages belong on that list, not external docs,
login, app, admin, or API URLs.

After a production deploy, confirm [sitemap.xml](https://fridaygate.com/sitemap.xml)
returns the generated XML before submitting that URL in Search Console for
`fridaygate.com`.

## Netlify deployment

Netlify uses `netlify.toml` to build and publish `dist`. A Netlify Function handles both waitlist routes, storing published production signups in a private, site-wide Blobs store. Draft deploys use their own deploy-scoped store. Netlify binds Blobs automatically on hosted sites; no database credential is required. The standalone Node server still uses SQLite.

Production signups queue an owner notification using Netlify Forms. Enable
form detection, deploy the static form blueprint, and configure an email
notification scoped to `fridaygate-waitlist`. Netlify sends notifications for
verified submissions; check the recipient's inbox to confirm delivery.
Existing signup storage is retained, and drafts and local development do
not send notifications.

The new waitlist starts empty. Export and transfer historical signups privately before switching the public domain. Keep any exports and SQLite files out of Git. Arrange backups and spam protection before relying on the form for a public campaign.

Serve the independent build on a preview URL before changing the public domain. The marketing website, app, and documentation can be released independently.
