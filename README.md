# Club Webpage

The Metarics club site — Next.js (Pages Router) deployed as the `clubpage`
Cloudflare Worker with [vinext](https://github.com/cloudflare/vinext).

## Getting Started

Install dependencies and run the Next.js dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

For the Cloudflare Worker runtime:

```bash
npm run dev:vinext     # Vite dev server on port 3001
npm run build:vinext   # Production build + prerender
npm run start:vinext   # Preview the built Worker
npm run deploy:vinext  # Deploy with vinext-cloudflare
```

Blog posts live in `blogposts/` and events in `events/`; both are bundled at
build time with `import.meta.glob` and prerendered by vinext.

## Auth0

Authentication uses `@auth0/nextjs-auth0` v4. `proxy.ts` mounts the SDK routes
under `/auth/*`; `/profile` is protected server-side with
`auth0.withPageAuthRequired()`.

Bindings live in `cloudflare.config.ts`:

- `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID` — text bindings (replace the placeholders)
- `AUTH0_CLIENT_SECRET`, `AUTH0_SECRET` — secrets (local fake values go in `.dev.vars`, see `.dev.vars.example`)
- `APP_BASE_URL` — `https://club.nandanvarma.com` in production, `http://localhost:3000` in dev

Register these URLs in the Auth0 application dashboard:

- Allowed Callback URLs: `https://club.nandanvarma.com/auth/callback`, `http://localhost:3000/auth/callback`
- Allowed Logout URLs: `https://club.nandanvarma.com`, `http://localhost:3000`
