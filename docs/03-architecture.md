# Globion.co — Technical Architecture

## 1. Stack (recommended)

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **Next.js (App Router), React Server Components** | SSG/ISR for SEO, file-based routes, built-in metadata/OG/sitemap APIs |
| Language | TypeScript (strict) | |
| Styling | **Tailwind CSS v4** with CSS-variable design tokens | Zero-runtime styling. Tokens shared with the shader via CSS vars. |
| Motion | **Motion** (`motion/react`, formerly Framer Motion) via `LazyMotion` + `m` + `domAnimation` | ~5kb initial instead of ~34kb. Only client islands use it. |
| Shaders | **Raw WebGL** (one fullscreen-triangle program, ~3kb) | three.js (~150kb) is overkill for a 2D fragment shader. OGL (~10kb) is an acceptable alternative. |
| Heatmap | Canvas 2D in a client component | Thousands of cells cheaply. No DOM nodes per cell. |
| Content | MDX + typed TS objects in `/content` | Add a product = add a file. CMS (Sanity/Payload) later if needed. |
| Images | `next/image` (AVIF/WebP), `sharp` for build-time posters | |
| Video (if used) | **ffmpeg**-encoded AV1/VP9 WebM + H.264 MP4 fallback, with poster | See §5 |
| Hosting | Vercel (or Cloudflare Pages / self-hosted Node) | Edge CDN, image optimisation, OG generation |
| Analytics | Plausible / Umami / Vercel Analytics **[DECIDE]** | Light, cookie-less, loads after interaction |

**Alternative if pure static is preferred:** Astro with React islands gives the same visuals and ships less JS by default. Next.js is recommended because the product family will likely grow into dynamic pages (blog, careers, docs, auth hand-offs).

## 2. Folder structure

```
globion/
├─ app/
│  ├─ layout.tsx               # fonts, <html>, nav, footer, Organization JSON-LD
│  ├─ page.tsx                 # landing
│  ├─ products/
│  │  ├─ page.tsx
│  │  └─ [slug]/
│  │     ├─ page.tsx           # generateStaticParams from /content/products
│  │     └─ opengraph-image.tsx
│  ├─ platform/page.tsx
│  ├─ about/ careers/ contact/ legal/
│  ├─ sitemap.ts  robots.ts  manifest.ts
│  └─ opengraph-image.tsx
├─ components/
│  ├─ ui/                      # Button, Link, Tag, Container, Section, Skeleton
│  ├─ layout/                  # Nav, Footer, MobileMenu
│  ├─ visual/                  # HeatGradient, DitherLayer, PixelHeatmap, Poster
│  ├─ sections/                # Hero, ProductStrip, PlatformDiagram, Figures, CTA
│  └─ motion/                  # MotionProvider (LazyMotion), Reveal, Stagger
├─ content/
│  ├─ products/*.ts            # one file per product
│  └─ site.ts                  # nav, footer, socials, contact
├─ lib/
│  ├─ seo.ts                   # buildMetadata(), jsonLd helpers
│  ├─ noise.ts                 # seeded noise shared by heatmap + posters
│  └─ webgl.ts                 # tiny program/uniform helpers
├─ shaders/heat.frag.glsl
├─ styles/tokens.css           # palette + type tokens (single source)
├─ scripts/render-posters.ts   # renders shader/heatmap stills → /public/posters
└─ docs/
```

## 3. Rendering strategy

| Route | Mode |
|-------|------|
| `/`, `/platform`, `/about`, `/products`, `/products/[slug]` | Static (SSG) at build. Revalidate on content change. |
| `/contact` | Static page + Server Action for the form |
| `opengraph-image` | Generated at build per route |

**Server Components by default.** Only these are client components (`"use client"`):
`HeatGradient`, `PixelHeatmap`, `MotionProvider`/`Reveal`, `MobileMenu`, `ContactForm`.

## 4. Loading & performance plan

### Budget (landing page, mobile)
| Metric | Target |
|--------|--------|
| LCP | < 2.0s p75 (hero headline text or poster) |
| CLS | < 0.05 |
| INP | < 200ms |
| JS on first load | < 110kb gzip |
| Fonts | ≤ 2 files preloaded (display + text, latin subset, woff2) |

### Hero loading sequence
1. **HTML** arrives with the headline text on a solid ink ground. The headline text is the LCP element, so there is no image to wait for.
2. The heatmap band below it shows a pre-rendered PNG of the same seeded heatmap (a few kb). After hydration + `requestIdleCallback`, `PixelHeatmap` takes over and starts ticking.

### Footer gradient loading sequence
1. The footer renders with a `<Poster>`: a pre-rendered AVIF still of the fire gradient (~20–40kb, `loading="lazy"`).
2. When the footer comes within 400px of the viewport, `HeatGradient` is imported with `next/dynamic({ ssr: false })`. Zero shader cost for people who never scroll that far.
3. The shader renders its first frame, then **cross-fades** over the poster (400ms opacity). Nothing jumps.
4. If WebGL fails, `prefers-reduced-motion` is set, or `navigator.connection.saveData` is true, the poster simply stays.

### Below-the-fold visuals
- `PixelHeatmap` and any video mount when an `IntersectionObserver` reports them within `rootMargin: 200px`.
- Each canvas pauses its `requestAnimationFrame` loop when off-screen and when `document.hidden`.
- A single shared rAF ticker drives all animated canvases (not one loop per component).
- DPR capped at 1.5 for shaders and 2 for heatmaps. The dither is pixelated on purpose, so there's no need for full 3x.

### Skeletons
- Every async/lazy visual reserves its box with fixed `aspect-ratio`, so CLS stays at 0.
- The skeleton *is* the brand: a static dithered still (poster) or a flat heatmap grid in one tone. No grey shimmer bars.
- Route-level `loading.tsx` uses the same layout shell (nav, title block, tile grid with heatmap placeholders).

## 5. Video / ffmpeg pipeline (only if a video loop is used)

Prefer the live shader (sharper and lighter). Use video only for a complex hero loop that can't be done in a shader.

```bash
# 6s seamless loop, 1280w, no audio
ffmpeg -i hero.mov -t 6 -vf "scale=1280:-2,fps=30" -an \
  -c:v libsvtav1 -crf 38 -preset 6 -pix_fmt yuv420p hero.av1.webm
ffmpeg -i hero.mov -t 6 -vf "scale=1280:-2,fps=30" -an \
  -c:v libx264 -crf 26 -preset slow -profile:v high -pix_fmt yuv420p \
  -movflags +faststart hero.h264.mp4
ffmpeg -i hero.mov -frames:v 1 -vf "scale=1280:-2" poster.avif
```

```html
<video autoplay muted loop playsinline preload="none" poster="/posters/hero.avif">
  <source src="/video/hero.av1.webm" type="video/webm; codecs=av01.0.05M.08">
  <source src="/video/hero.h264.mp4" type="video/mp4">
</video>
```
Target ≤ 600kb per loop. Load only when in view. Never show it under reduced motion.

## 6. SEO

- `lib/seo.ts → buildMetadata({ title, description, path, image })` is used by every route. It sets the canonical, OG, Twitter card and `metadataBase = https://globion.co`.
- Title pattern: `{Page} — Globion` (landing: `Globion Technologies — A platform that scales`).
- JSON-LD:
  - `/` → `Organization` (name "Globion Technologies", url, logo, sameAs, slogan "A platform that scales", email support@globion.co), `WebSite`
  - `/products/[slug]` → `SoftwareApplication` (name, applicationCategory, operatingSystem: Web, url) + `FAQPage` + `BreadcrumbList`
- `app/sitemap.ts` is generated from routes plus product content files. `robots.ts` allows everything and points at the sitemap.
- Semantic HTML: one `<h1>` per page, landmark elements, descriptive link text, `alt` text on all images.
- Visual canvases are `aria-hidden="true"`. Text is never baked into images or shaders.
- Internal linking: every product page links to 2–3 related products and to `/platform`.

## 7. Scalability (site + platform message)

- Adding a product = add `content/products/<slug>.ts`. Routes, sitemap, OG image, JSON-LD and heatmap identity all derive from it.
- Static output means the site is CDN-cached globally. Traffic spikes cost nothing extra.
- Shared design tokens (`tokens.css`) can be published as a small package later, so each product app (LexaBook, AICampz, ...) can share the Globion look.

## 8. Quality gates (CI)

- `tsc --noEmit`, ESLint, Prettier
- Lighthouse CI on `/` and one product page: Performance ≥ 90 (mobile), SEO 100, Accessibility ≥ 95
- Bundle size check (`@next/bundle-analyzer`) against the 110kb budget
- Playwright smoke: routes render, nav works, reduced-motion shows posters
