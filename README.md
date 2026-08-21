# Ink & Insight — Public Landing & Navigation

A static React SPA implementing the authoritative Public Landing & Navigation LLD for a role-based blog. It provides a responsive landing page, role-aware navigation, latest-post preview, robust localStorage reads, and client-side route guards.

## Scope

This cluster intentionally owns public navigation and routing only. Authentication administration and blog CRUD are external sibling-cluster responsibilities.

### Browser data contracts

- `session`: `{ "username": "Ada", "role": "admin" | "user", "avatar": "optional emoji" }`
- `posts`: array of `{ id, title, author: { username, role, avatar }, createdAt }`

Malformed/missing records are handled as logged out or as an empty post list. The latest preview sorts posts by `createdAt` descending and shows up to three.

## Run locally

```bash
npm install --no-bin-links
node node_modules/vite/bin/vite.js
```

Open the address printed by Vite. Set `session` and `posts` in browser localStorage to exercise role-aware views. Protected paths are `/dashboard` and `/admin`; an invalid or missing session redirects to `/login`.

## Verification

The workspace mount disables Node binary links, so invoke installed tools directly:

```bash
node node_modules/vitest/vitest.mjs run
node node_modules/vite/bin/vite.js build
```

Tests cover defensive storage reads, session validation, latest-post ordering, landing fallbacks, role-aware navbar links, and logged-out/user/admin guard behavior.

## Deployment

`vercel.json` rewrites all paths to `index.html` for SPA routing. The compiled static application is emitted to `dist/`.
