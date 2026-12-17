# Metarics — Club Showcase

Showcase site for **Metarics**, the Data Science club of **BVRIT Narsapur**
(CSE — Data Science department), active from 2021 to 2024.

Static **Astro 7** site with React islands, Tailwind CSS v4 and `motion`
animations, deployed as an **assets-only Cloudflare Worker** at
**https://metarics.nandanvarma.com** — no server code, no runtime bindings.

## Commands

```bash
npm install
npm run dev         # Astro dev server
npm run build       # Static build to dist/ (pages, OG images, sitemap)
npm run preview     # Preview the built site locally
npm run check       # astro check (types)
npm run lint        # ESLint
npm run deploy      # cf deploy dist (run build first)
```

## Structure

- `src/content/events/`, `src/content/posts/`, `src/content/timeline/` — typed
  Markdown content collections for events, writing and the club timeline.
- `src/content/campus/` — typed **BVRIT campus timeline** entries, each with its
  official source URL; framed as campus context, not club achievements.
- `src/content/site.ts` — verified structured content (impact metrics, roles,
  BVRIT facts, GitHub/Instagram links).
- `src/content/placeholders.ts` — the single file for unverified or omitted
  content (attendance, winners, speakers, other team members, photos, and
  verified campus items still missing a source URL). Nothing in it renders on
  the site.
- `src/pages/og/[...slug].png.ts` — build-time OG images for every page, event
  and post (`satori` + `sharp`).
- `public/_headers` — immutable caching for hashed `/_astro/*` assets.
- `cloudflare.config.ts` — Worker `clubpage`, domain `metarics.nandanvarma.com`,
  `htmlHandling: "drop-trailing-slash"`, `notFoundHandling: "404-page"`.

Contact is via the club's [GitHub](https://github.com/Metarics) and
[Instagram](https://www.instagram.com/metarics_bvrit) only.
