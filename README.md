# guvercin-try

The guvercin desktop UI, running as a plain website with a fake backend — the
"try it" experience for the marketing site.

Visually and interactively it is the real app: same components, same CSS, same
routes, same settings screens. What is different is that nothing leaves the
browser. There is no IMAP connection, no SMTP, no Rust process, no database.

## How it works

The app was copied verbatim from `guvercin-desktop/frontend`. Rather than
editing components to fake their data, two seams were replaced underneath them:

**1. The network — `src/mock/`**

`src/mock/install.js` is imported first in `main.jsx` and swaps `window.fetch`
for `src/mock/server.js`, which answers every `/api/...` request from an
in-memory store. Response shapes mirror `rust-backend` exactly, so not one
component, hook or util needed changing.

- `data.js` — the demo dataset (mail, contacts, tasks, events), anchored to
  "now" so the inbox always looks freshly delivered.
- `store.js` — the mutable state. Reads, moves, deletes and sends land here, so
  the app behaves like a real client for as long as the tab is open.
- `server.js` — the route table and dispatcher.

A reload restores the pristine dataset. That is deliberate: the try-it page
should always open in a known-good state.

**2. Tauri — `src/mock/tauri/`**

The desktop app imports `@tauri-apps/*` for windowing, notifications, dialogs
and deep links. `vite.config.js` aliases each of those to a stub that answers
the way "nothing to do" would, so the browser build never touches Tauri.

## What does not work

By design, and mostly self-evident in the UI:

- Sending real mail. Composing, formatting and "sending" all work; the message
  lands in Sent locally and goes nowhere.
- Google / Microsoft / CalDAV sign-in and sync — these report unavailable.
- Attachment download, raw-source view and remote images.
- Detached mail and compose windows (there is only one browser window).
- Import/export from disk, and making guvercin the default mail app.

## Running it

```bash
npm install
npm run dev
```

Then open http://127.0.0.1:5174 — it goes straight to the demo inbox.

## Deploying

```bash
npm run build
```

Serve `dist/`. Two things to get right:

- **SPA fallback.** The app uses `BrowserRouter`, so every unknown path must
  rewrite to `index.html` (Netlify `_redirects`, Vercel `rewrites`, or
  `try_files $uri /index.html` on nginx).
- **Subpath hosting.** If this is served from something other than the domain
  root — `/try`, say — set `base: '/try/'` in `vite.config.js` before building.
