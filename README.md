# globion.co

Company site for Globion Technologies. Next.js 16 (App Router), Tailwind CSS v4, Motion.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build (type-checks too)
pnpm start      # serve the build
```

## Where to edit

| What | File |
|------|------|
| Tagline, description, email, social links, team | `content/site.ts` |
| Products (tiles, search, footer) | `content/products.ts` |
| Colours, fonts, layout styles | `app/globals.css`, `lib/palette.ts` |

A social icon appears in the footer only once its `href` is filled in. Founder photos live in `public/team` (4:5 cut-out on the shared studio backdrop, 960x1200) and are listed in `team[]`.

## Deploy (Vercel)

```bash
vercel login
vercel          # preview deploy
vercel --prod   # production
```
Then add `globion.co` under Project → Settings → Domains and point DNS at Vercel.

Specs and design decisions: `docs/`.
