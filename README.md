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

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) checks out
guvercin-desktop, runs `npm run build:demo` and publishes the result to GitHub
Pages. It runs on every push here, once a day to pick up changes merged into
guvercin-desktop, and on demand from the Actions tab, where a branch, tag or
commit of guvercin-desktop can be chosen.
