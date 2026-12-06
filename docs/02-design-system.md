# Globion — Design System (draft for decision)

Direction: **modern edition of an old print.** Think research-lab annual report, Swiss poster, risograph, early computer graphics, all reprinted with today's precision.

Three visual ingredients define the brand:

1. **Heat gradient.** A multi-stop gradient (ink → ember → orange → amber → bone) that flows slowly, like heat or a sunrise. See reference image 1.
2. **Ordered dither.** A Bayer-matrix dither that turns smooth gradients into visible print grain. This "old print" texture is what stops the gradient from looking like a stock AI glow.
3. **Pixel heatmap.** A grid of cells, each coloured by a data value and stamped with a small glyph (dot, slash, cross). See reference image 3. Used for product identities, data bands and dividers.

Live comparison of all options below: open `docs/style-picker.html` (also published as an artifact).

---

## 1. Colour: three directions **[DECIDE: pick one]**

### A. Ember (recommended)
Taken from reference image 1 (gradient) and image 3 (heatmap). Warm, energetic, and different from the blue/purple most AI companies use.

| Token | Hex | Role |
|-------|-----|------|
| `ink` | `#0B0503` | Ground (dark), text on light |
| `ember` | `#C8120A` | Gradient stop 2, rare emphasis |
| `flame` | `#FF5A00` | Primary action, links |
| `amber` | `#FFB23F` | Gradient stop 4, highlights |
| `bone` | `#F7EFE3` | Light ground, text on dark |
| Heatmap set | `#62B23F` leaf · `#FF73B9` pink · `#8C3A12` rust · `#FF6A00` orange · `#FFC400` yellow | Heatmap cells only |

### B. Riso
Risograph inks on paper. Brighter and more playful. Suits consumer products like EnglishPersonAI and AICampz.

| Token | Hex | Role |
|-------|-----|------|
| `paper` | `#F1ECE2` | Ground |
| `ink` | `#15130F` | Text |
| `riso-blue` | `#2B44E0` | Primary |
| `fluoro-pink` | `#FF4FA8` | Accent |
| `yellow` | `#FFD31A` | Highlight |
| Heatmap set | blue · pink · yellow · `#1E9E6A` green · ink | |

### C. Infrared
A thermal-camera palette: cold violet-blue running through magenta into hot yellow. Feels more technical and "data". Best fit for a platform/infra story.

| Token | Hex | Role |
|-------|-----|------|
| `void` | `#07060F` | Ground |
| `indigo` | `#2A1A8C` | Gradient stop 2 |
| `magenta` | `#D3247A` | Primary |
| `heat` | `#FF8A1F` | Accent |
| `white-hot` | `#FFF4C9` | Light text / top stop |

**Rule for all three:** body text is always plain ink on bone, or bone on ink. Never place text over the dither or heatmap without a solid plate behind it.

---

## 2. Typography: three pairings **[DECIDE: pick one]**

All are free on Google Fonts. In production they are self-hosted through `next/font`, so there is no layout shift and no third-party request.

| | Display | Text | Data / labels | Feel |
|-|---------|------|---------------|------|
| **1. Industrial (recommended)** | Archivo, 800, width 112–125 (expanded) | Archivo 400/500 | IBM Plex Mono 500 | Old American grotesque. Machine manuals, freight labels. Wide and confident. |
| **2. Editorial** | Newsreader 500 (opsz display) | Schibsted Grotesk 400/500 | IBM Plex Mono | Newspaper serif headline over a clean grotesk. Feels serious and timeless. |
| **3. Signage** | Big Shoulders Display 800 | IBM Plex Sans 400/500 | IBM Plex Mono | Condensed railway/poster signage. Loud and vertical. |

Paid upgrade path (optional, later): ABC Diatype, Söhne, or GT America would push pairing 1 further.

### Type scale (fluid, 4 sizes + data)
| Token | Size | Line height | Use |
|-------|------|-------------|-----|
| `display` | `clamp(48px, 8vw, 120px)` | 0.95 | Hero headline only |
| `h1` | `clamp(36px, 4.5vw, 56px)` | 1.05 | Page/section titles |
| `h2` | `clamp(22px, 2.2vw, 28px)` | 1.2 | Card titles, sub-sections |
| `body` | `17px` | 1.55 | Paragraphs, max 68ch |
| `small` | `14px` | 1.45 | Captions, footer |
| `data` | `13px` mono | 1.3 | Heatmap legends, figures, tags |

Tracking: display −0.03em, h1 −0.02em, body 0. Labels use sentence case. No all-caps eyebrows.

---

## 3. Space, grid, shape

- Base unit 4px. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Content max-width 1280px. 12-column grid, 24px gutter (16px on mobile).
- Section padding: `clamp(64px, 10vw, 160px)` block.
- Radius: **0 by default** (print look). 2px on inputs, 999px on pills only.
- Borders: 1px hairlines in `ink / 12%` on light, `bone / 14%` on dark.
- Shadows: none. Depth comes from colour fields and the dither.

## 4. Visual primitives (specs)

### Heat gradient
- Fragment shader. Domain-warped fbm noise mapped through a 5-stop colour ramp (the palette's gradient stops).
- Drift speed: very slow (one full cycle ≈ 40s). Pauses when off-screen or when the tab is hidden.
- Mouse/scroll influence: optional ±4% warp toward the pointer. Disabled on touch.

### Dither
- 8×8 Bayer ordered dither, applied in the same shader pass. Uniforms: `pixelSize` (2–6px), `levels` (4–8 per channel), `amount` (0 to 1).
- Default: pixelSize 3, levels 6, amount 0.6 (grain visible but not loud).

### Pixel heatmap
- Canvas 2D (or SVG for under ~600 cells). Cell size 12–16px, 1px gap.
- Value field = seeded 2D noise. Thresholds map values to the 5 heatmap colours.
- Each colour has a glyph: leaf = cross, pink = dot, rust = H-bar, orange = slash, yellow = slash.
- Animation: values drift; cells change colour in steps (no tween), so it reads as data updating.

## 5. Components (style rules)

- **Buttons.** Primary: flame fill, ink text, square corners, 48px height. Secondary: 1px outline. Hover: fill shifts one stop up the ramp, 120ms.
- **Product tile.** Heatmap header (seeded by product), name in h2, one line, arrow link. No card shadow. Separated by hairlines.
- **Nav.** Ink bar, logo left, links centre/right, single CTA.
- **Figures.** Large display numerals with a mono label underneath, on a heatmap band.

## 6. Voice & tagline

Plain, specific and confident. No hype words ("revolutionary", "unleash").

**Tagline (decided): "A platform that scales."**

- Used as the hero `<h1>`, in the home page `<title>`, OG image and Organization JSON-LD `slogan`.
- Supporting line under it names the products: "Globion builds AI-native products like EnglishPersonAI, AICampz, LexaBook and AR Mail on one platform, made to serve thousands of people at once."

## 7. Don'ts

Purple/blue AI gradients · glassmorphism · drop shadows on cards · emoji icons · all-caps tracked eyebrows · 3D blobs · stock photos of robots · centred-everything layouts.
