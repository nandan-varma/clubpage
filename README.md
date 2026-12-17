# Club Webpage

The Metarics club site — a Next.js (Pages Router) app statically exported with
[vinext](https://github.com/cloudflare/vinext) and deployed as an assets-only
Cloudflare Worker at **https://club.nandanvarma.com**.

## Getting Started

```bash
npm install
npm run dev      # Vite/vinext dev server (port 3001)
npm run build    # Static export to dist/client
npm run start    # Preview the built site locally
npm run deploy   # cf deploy dist/client
```

Blog posts live in `blogposts/` and events in `events/`; both are bundled at
build time with `import.meta.glob` and exported to static HTML. There is no
server-side code, no authentication, and no runtime bindings.
