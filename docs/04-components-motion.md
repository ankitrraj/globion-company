# Components, Skeletons & Motion

## 1. Component inventory

| Component | Type | Props (key) | Notes |
|-----------|------|-------------|-------|
| `Container` | server | `size?: "md" \| "lg"` | max-width + gutters |
| `Section` | server | `tone: "ink" \| "bone" \| "heat"` | sets ground + text colour |
| `Button` | server | `variant: "primary" \| "outline" \| "ghost"`, `href?` | renders `<a>` or `<button>` |
| `Tag` | server | `status: "live" \| "beta" \| "soon"` | mono label |
| `Nav` | server | | logo left; right side has only **Products** + `GooeyInput` search. Sticky, translucent ink after 80px scroll. |
| `GooeyInput` | client | `placeholder`, `value`, `onValueChange`, `onOpenChange` | Aceternity UI, saved as-is in `components/ui/gooey-input.tsx` (needs `motion`, `clsx`, `tailwind-merge`, `lib/utils.ts`). Trigger only: click opens `SearchSpotlight`. |
| `SearchSpotlight` | client (lazy) | `items: {group, title, meta, href, color}[]` | Mac Spotlight-style overlay: full-screen dim + blur, centred frosted panel (640px), big input with category chip, filter pills (All / Products / Pages / People / Connect), grouped results with icon tile + title + meta line. Keys: ⌘K/Ctrl K anywhere, ↑↓, ↵, Tab cycles filter, Backspace clears chip, Esc closes. Body scroll locked, focus returns to trigger. Build on `cmdk` (~5kb, accessible combobox) in Next.js; items generated from `content/products` + site pages, so new products appear automatically. |
| `Poster` | server | `src`, `alt=""`, `priority` | static still, the LCP + fallback for every visual |
| `HeatGradient` | client (dynamic) | `palette`, `speed`, `dither`, `pixelSize`, `interactive` | WebGL. Fades in over `Poster`. |
| `PixelHeatmap` | client (lazy) | `seed`, `cols`, `rows`, `cell`, `palette`, `animate` | Canvas 2D, glyph-stamped cells |
| `Hero` | server | `title`, `lede`, `ctas` | ink ground + PixelHeatmap band (heatmap poster first) |
| `Footer` | server | `cta`, `columns` | composes Poster + HeatGradient (fire rising from bottom) + `SocialLinks` + wordmark (giant globion + small technologies) + legal row |
| `ProductTile` | server | `product` | heatmap header seeded by `product.heatSeed` |
| `ProductStrip` | server | `products[]` | responsive grid, hairline dividers |
| `PlatformDiagram` | server (SVG) | `layers` | products sitting on one platform layer |
| `Figures` | server | `items: {value, label}[]` | display numerals on a heatmap band |
| `CTA` | server | `title`, `action` | gradient band, reversed |
| `ContactForm` | client | | Server Action, honeypot, states |
| `Skeleton` | server | `variant: "tile" \| "hero" \| "text"` | dithered/flat brand placeholders |
| `AnimatedTooltip` | client | `items: {id, name, designation, image}[]` | Aceternity UI, saved as-is in `components/ui/animated-tooltip.tsx` (uses `motion`). Team row under the hero. Needs real team names, roles, photos. |
| `Hero` + `HeroShowcase` | server + client | reads `heroSlides` | light hero: centred headline in Wix Madefor Display, pill CTA, then a product carousel (1.3s, keeps running on hover; stops only for the pause button, a hidden tab or reduced motion). The glow behind takes each slide's `glow` colours. Replaces the ink hero with the heatmap band |
| `FooterNav` | server | reads `footerNav` + products | ink block flush above the footer: logo left, native `<details name>` accordion right (Policies, Consultancy, Products, Company) |
| `/company/founders` page | server | reads `team` | portrait left, role / name / link / bio right between two rules; grayscale photo multiplied onto an amber plate. Not on the home page |
| `Reveal` | client | `delay?`, `y?` | Motion `m.div`, whileInView, once |

## 2. Page skeleton (landing, desktop 1280)

```
┌──────────────────────────────────────────────────────────────┐
│ [logo]                              Products   (( Search... ))│  Nav 64px, ink
├──────────────────────────────────────────────────────────────┤
│ INK GROUND                                                   │
│  A platform                                                  │  display, bone
│  that scales.                                                │
│  One sentence of support text.                               │
│  [Explore products]  [Talk to us]                            │
│▦▦▦▦▦▦▦▦▦▦▦▦  PIXEL HEATMAP BAND (full-bleed, ~260px)  ▦▦▦▦▦▦▦▦│
├──────────────────────────────────────────────────────────────┤
│        (A)(+)(+)(+)(+)  The people building Globion  ← tooltip │
├──────────────────────────────────────────────────────────────┤
│ ▦▦▦▦▦▦▦▦ │ ▦▦▦▦▦▦▦▦ │ ▦▦▦▦▦▦▦▦ │ ▦▦▦▦▦▦▦▦ │   Product strip     │
│ EnglishP. │ AICampz   │ LexaBook  │ AR Mail   │   bone ground       │
│ one line →│ one line →│ one line →│ one line →│                     │
├──────────────────────────────────────────────────────────────┤
│ Platform: title left │ diagram right (products on 1 layer)   │
├──────────────────────────────────────────────────────────────┤
│ ▦▦▦▦▦▦▦▦▦▦▦▦▦▦  HEATMAP BAND   120k  │  99.9%  │  4 products  │  real figures only
├──────────────────────────────────────────────────────────────┤
│ How we build: 4-step horizontal process                       │
├──────────────────────────────────────────────────────────────┤
│ FOOTER (ink top)  Build with Globion. [Talk]  │ Products │ Co. │ Contact │
│░░▒▒▓▓██  HEAT GRADIENT + DITHER rising like fire  ██▓▓▒▒░░│
│ [in] [discord] [gh] [ig] [x] [yt]   social icons, 44px targets │
│ GLOBION (giant) + "technologies" small, baseline-aligned     │
│ © 2026 Globion                              Privacy · Terms  │
└──────────────────────────────────────────────────────────────┘
```

Mobile (390): nav shows logo + search only. Hero headline is 2–3 lines at 48px. The product strip becomes a 1-column list with a short heatmap header per tile. The platform diagram stacks under its text.

## 3. Skeleton / loading states

| Element | Placeholder | Swap |
|---------|-------------|------|
| Hero visual | `Poster` (pre-rendered dithered still) | Shader cross-fades in, 400ms |
| Product tile heatmap | Static SVG/PNG of the same seeded heatmap, rendered at build | Canvas takes over when visible and starts animating |
| Fonts | `next/font` with `adjustFontFallback` (metric-matched fallback) | No reflow |
| Route change | `loading.tsx` with the same shell + flat one-tone heatmap blocks | Content streams in |

## 4. Motion system

Principle: **motion as data updating, not decoration.** Things step, tick and drift like an instrument. Nothing bounces.

### Tokens
| Token | Value | Use |
|-------|-------|-----|
| `dur-fast` | 120ms | hover, press |
| `dur-base` | 240ms | menus, reveals |
| `dur-slow` | 600ms | section entrance |
| `ease-out` | `cubic-bezier(.2,.7,.1,1)` | entrances |
| `ease-step` | `steps(6)` | heatmap / counter ticks |

### Choreography
1. **Hero load.** Headline lines reveal with a mask, bottom-up (y 100% → 0, 60ms stagger). The shader fades in after. The heatmap ticker starts last.
2. **Scroll reveal.** Sections fade from y 24px → 0, once, at 20% visibility (`Reveal`, `whileInView`, `viewport={{ once: true, amount: 0.2 }}`).
3. **Product tile hover.** The heatmap reseeds and steps through 3 frames (stepped, not tweened). The arrow moves 4px.
4. **Figures.** Numbers count up in stepped increments (`ease-step`) the first time they're seen.
5. **Gradient.** Continuous slow drift. A small warp toward the pointer on desktop. Scroll position shifts the palette phase slightly.

### Rules
- Animate only `transform` and `opacity` in the DOM. Canvases handle the rest.
- `prefers-reduced-motion: reduce` means no shader animation (static frame), no reveals (content visible), no counters (final value shown).
- `MotionProvider` wraps the app in `<LazyMotion features={domAnimation} strict>` and uses `<MotionConfig reducedMotion="user">`.
- Never animate filtered or blended elements.

## 5. Accessibility checklist

- Contrast: bone on ink and ink on bone ≥ 12:1. Flame on ink for large text only (check final palette).
- All canvases are `aria-hidden`. Their meaning is repeated in text.
- Focus ring: 2px flame outline, 2px offset, on every interactive element.
- Keyboard: nav menu, mobile menu (focus trap, Esc closes), skip-to-content link.
- Targets ≥ 44px.
