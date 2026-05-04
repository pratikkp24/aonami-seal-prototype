# Aonami Seal · Vite + React prototype shell

Vite + React app that hosts the existing 6-persona Seal prototype HTMLs.

- **React landing page** (`src/App.jsx`) — picker grid with all six personas + design-canvas link.
- **Existing HTMLs** live in `public/` so their relative cross-page links keep working without modification (`href="tte.html"` resolves to `/tte.html`).
- `seal-common.css`, `uploads/` are also served from `public/`.

## Develop

```sh
npm install
npm run dev   # → http://127.0.0.1:5174
```

## Deploy to Vercel

```sh
npx vercel --prod
```

Vercel auto-detects Vite (see `vercel.json`). Build runs `vite build`, output is `dist/`.

## Layout

```
prototype-seal-app/
├── index.html              ← React entry (the picker landing page)
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   └── app.css
├── public/                 ← served at site root
│   ├── tte.html
│   ├── passenger.html
│   ├── cris.html
│   ├── counter.html
│   ├── ticket.html
│   ├── sample.html
│   ├── Aonami Seal.html
│   ├── seal-common.css
│   └── uploads/
├── vite.config.js
├── vercel.json
└── package.json
```

## Why this shape

The six persona HTMLs were built standalone (Babel inline + React UMD per page) and the IR submission deck screenshots are pinned to them. Rewriting them as React components would risk visual drift. Treating them as static assets in `public/` keeps the demo identical to what's in the deck while giving you a Vercel-ready Vite + React surface to grow.

When you want any single page to become "real" React, port it from `public/<page>.html` into `src/pages/<Page>.jsx`, mount it on a route, and remove the static copy.
