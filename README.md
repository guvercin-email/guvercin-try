# guvercin-try

Deployment for [try.guvercin.email](https://try.guvercin.email), the guvercin
interface running in a plain browser over sample data. Nothing leaves the tab:
there is no IMAP, no SMTP, no database and no account, and a reload restores the
sample data.

The demo's source lives in
[guvercin-desktop](https://github.com/guvercin-email/guvercin-desktop): it is the
desktop frontend built with `vite --mode demo`, which swaps the Tauri modules for
browser stand-ins and answers API requests from an in-memory mock
(`frontend/src/demo/`). Keeping one copy of the interface means the demo always
matches the app.

## Running it locally

```bash
git clone https://github.com/guvercin-email/guvercin-desktop.git
cd guvercin-desktop/frontend
npm install
npm run dev:demo
```

Then open http://127.0.0.1:5174.

## Deploying

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) resolves the latest
published stable guvercin-desktop release to its commit, builds the demo, and
publishes it to GitHub Pages. It runs on pushes to Try's `main`, daily, and on
demand from the Actions tab. Leave `ref` blank to deploy. To build a preview
artifact, supply a desktop branch, tag, or commit as `ref`.

The workflow applies a demo-only mobile layout patch to the `v0.8.0` release
commit. Later releases need to include the responsive layout upstream to pass
the viewport checks. The workflow checks direct navigation and reloads before
uploading the Pages artifact. Known routes have their own entry points, so
unknown routes and missing assets return HTTP 404. Crawlers can fetch the demo
pages and read their `noindex` directive.
