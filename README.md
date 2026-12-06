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
npm run build
npm start
```

The production server serves the built site and both waitlist endpoints. Set `PORT` and, if needed, `HOST` for your deployment. Set `WAITLIST_DB_PATH` to a file on a persistent volume for production. Only run multiple processes against a properly coordinated storage setup.

The new waitlist starts empty. Any historical signups must be transferred through a private data export and import before the DNS cutover. Keep the SQLite file and exported records outside Git, and arrange backups and spam protection on the production host.

Serve the independent build on a preview URL before changing the public domain. The marketing website, app, and documentation can be released independently.
