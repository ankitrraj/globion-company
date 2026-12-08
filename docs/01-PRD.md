# Globion.co — Website PRD

Status: Draft v0.1 · Owner: Globion · Date: 2026-12-06
Open items are marked **[DECIDE]**.

## 1. Summary

Globion is an AI-native product company. It ships several AI products (EnglishPersonAI, AICampz, LexaBook, AR Mail, and more to come) on one shared platform that is built to deliver fast and scale to many thousands of users.

globion.co is the company website. It has two jobs:

1. **Explain Globion in one look.** What it is (an AI-native platform company), what it ships (the product family), and why that matters (speed and scale).
2. **Send people to the right product.** Each product gets a clear entry point and its own SEO-indexable page.

The look is **"modern edition of an old print"**. That means multi-stop heat gradients, ordered-dither shading, and pixel heatmap grids, set in a confident grotesk typeface. It should read like a 1970s research-lab annual report reprinted today. It should not look like a generic AI startup site (no purple glow, no glassmorphism cards, no floating 3D blobs).

## 2. Goals and non-goals

### Goals
| # | Goal | Measure |
|---|------|---------|
| G1 | Fast, even on mid-range Android over 4G | LCP < 2.0s (p75), CLS < 0.05, INP < 200ms |
| G2 | Strong SEO for brand and product queries | Lighthouse SEO 100; every product page indexable with structured data |
| G3 | A visual identity people remember | Gradient + dither + heatmap system used on every page, not only the hero |
| G4 | Scales with the product family | Adding a product = adding one content file, with no new code |
| G5 | Accessible | WCAG 2.1 AA; all motion respects `prefers-reduced-motion` |

### Non-goals (v1)
- No product dashboards, auth or billing. Those live in each product's own app.
- No CMS on day one. Content lives in MDX/TS files in the repo. A CMS can be added later (see architecture doc).
- No heavy 3D (three.js scenes, WebGL models).
- No autoplaying video with sound.

## 3. Audience

| Who | What they need from the site |
|-----|------------------------------|
| Prospective users of a product | Find the product, understand it in 10 seconds, click through |
| Partners / enterprise buyers | Trust: what Globion is, how it scales, how to contact |
| Hiring candidates | What Globion builds, culture, open roles |
| Investors / press | Company story, product list, contact, brand assets |

## 4. Site map (v1)

```
/                       Landing (hero, platform, products, scale, CTA)
/products               All products grid
/products/[slug]        One page per product (englishpersonai, aicampz, lexabook, ar-mail, ...)
/platform               The shared AI-native platform: how it ships fast and scales
/about                  Company, mission, team (optional in v1)
/careers                Roles (can link out to a job board)
/contact                Contact form + email
/brand                  Logo, colours, usage (press kit)        [DECIDE: v1 or v2]
/legal/privacy, /legal/terms
```

## 5. Landing page: section by section

| # | Section | Content | Visual |
|---|---------|---------|--------|
| 1 | Nav | Logo, Products, gooey search pill that opens a full-screen Spotlight-style search (products, pages, people, contact; ⌘K / Ctrl K) | Solid ink bar. Turns translucent after scroll. Other pages (Platform, About, Careers, Contact) are linked from the footer. |
| 2 | Hero | Headline (1 line of positioning), 1 sentence of support, 2 CTAs (Explore products / Talk to us) | Solid ink ground (headline always readable) + full-bleed **pixel heatmap** band below the copy. Static heatmap PNG first for LCP. **[DECIDE: final hero visual]** |
| 3 | Product strip | 4+ product tiles with name, one line, link | Each tile has its own **pixel heatmap** pattern seeded by product name |
| 4 | Platform | 3 to 4 pillars: shared models, shared infra, ship weekly, scale to 1000s | Diagram: one platform layer under many products |
| 5 | Scale / proof | Real numbers only (users, requests/day, uptime) **[DECIDE: which numbers are real and can be published]** | Large figures on a **heatmap** band |
| 6 | How we build | Short timeline / process | Dither-shaded illustrations |
| 7+8 | Footer (with closing CTA) | "Build with Globion" + CTA, link columns, social icon row (LinkedIn, Discord, GitHub, Instagram, X, YouTube), giant `globion` wordmark with small `technologies` beside it, legal row (© Globion Technologies) | **Heat gradient + dither** rising from the bottom like fire (WebGL). Links sit in the dark top; the wordmark in ink sits on the bright bone base. Lazy-loaded when near the viewport. |

## 6. Product page template (`/products/[slug]`)

Generated from one content file per product:

```ts
{
  slug: "lexabook",
  name: "LexaBook",
  tagline: "...",
  description: "...",          // used for meta description too
  url: "https://...",          // external product app
  status: "live" | "beta" | "soon",
  heatSeed: 42,                // seeds its heatmap pattern
  accent: "orange",            // one of the brand heat colours
  features: [{ title, body }],
  faqs: [{ q, a }],            // also emitted as FAQPage JSON-LD
}
```

Sections: hero (product heatmap + name + CTA to app), 3 to 6 features, how it works, FAQ, related products, CTA.

## 7. Functional requirements

- FR1. All pages are server-rendered or statically generated. Text content is in HTML on first byte.
- FR2. The footer shows a static poster (AVIF/WebP) of the gradient first. The live shader loads only when the footer is within 400px of the viewport, then fades in.
- FR3. Heavy visuals (shader, heatmap canvases, below-fold video) load lazily, only when in or near the viewport.
- FR4. Every visual has a non-JS / reduced-motion fallback (static image or CSS gradient).
- FR5. Each route has title, description, canonical, Open Graph and Twitter images. OG images are generated per page.
- FR6. Sitemap.xml, robots.txt, Organization + WebSite JSON-LD on `/`, SoftwareApplication + FAQPage JSON-LD on product pages.
- FR7. Contact form posts to a server action or route handler, with spam protection and a success/error state.
- FR8. Analytics are privacy-friendly and do not block render. **[DECIDE: Plausible / Umami / Vercel Analytics / GA4]**

## 8. Content still needed from Globion

- [ ] Logo (SVG, plus mono version) **(you'll send this later)**
- [ ] Final product list, with one-line description and URL per product
- [ ] Correct spelling/branding of each product (for example "AR Mail" vs "ARMail" vs "AirMail")
- [x] Tagline / hero headline: "A platform that scales."
- [ ] Any real, publishable numbers (users, uptime, countries)
- [x] Contact email: support@globion.co
- [x] X: https://x.com/ANKIT___R
- [x] Logo: `public/brand` (original JPEG plus transparent dark and light PNGs made from it; an SVG would be sharper)
- [x] Founders: Ankit Rajoria (Founder & CTO), Rohit Choudhary (Co-founder & CEO), photos in `public/team`
- [ ] Other social profile URLs (LinkedIn, Discord, GitHub, Instagram, X, YouTube), company address (for footer and JSON-LD)

## 9. Milestones

| Phase | Output |
|-------|--------|
| P0 Docs | This PRD, design system, architecture, components/motion spec, style picker **(now)** |
| P1 Decisions | Pick palette + type + headline. Receive logo. |
| P2 Skeleton | Next.js app, tokens, layout, nav/footer, all routes with skeleton states |
| P3 Visuals | Gradient shader, dither, heatmap components, poster pipeline (ffmpeg/sharp) |
| P4 Content | Landing + product pages filled, SEO metadata, OG images |
| P5 Polish | Motion pass, a11y audit, performance budget check, launch |
