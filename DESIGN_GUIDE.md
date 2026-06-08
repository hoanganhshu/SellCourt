# Design Guide

A synthesis of design patterns from the reference repositories in `C:\SkillInterfaceCalude`:

| Repository | Role | Primary use case |
|---|---|---|
| **dub** | Production SaaS marketing + dashboard | Polished landing pages, semantic tokens, restrained motion |
| **magicui** | shadcn/ui extension library | Motion-heavy heroes, bento grids, social proof rails |
| **ui** (shadcn/ui) | Component registry + docs site | Foundational tokens, composable cards, PageHeader patterns |
| **tremor-npm** | Dashboard/analytics library | KPI typography, data-dense cards, chart layouts |

> **Note:** There is no `/references` folder at the SkillInterfaceCalude root. The repos above serve as the design reference set. Magic UI also ships internal recipes at `magicui/skills/magic-ui/references/`.

---

## 1. Typography

### Font families

| Role | Dub | Magic UI / shadcn | Recommendation |
|---|---|---|---|
| **Display / headlines** | Satoshi Variable (`font-display`) | Geist (`font-sans`) | Use one display font for marketing headings; keep it distinct from body |
| **Body** | Inter (`font-default`, rarely applied) | Geist / Inter | Single sans-serif for UI and body copy |
| **Monospace** | Geist Mono | Geist Mono | Code, labels, partner badges |
| **Heading (shadcn)** | — | Configurable `font-heading` | Optional second family for H1–H4 |

**Pattern:** Split display vs body fonts on landing pages. Dashboard/app surfaces can use one family throughout.

### Type scale

#### Marketing / landing headlines

| Level | Dub | Magic UI | shadcn/ui PageHeader | Suggested range |
|---|---|---|---|---|
| **H1** | `text-4xl sm:text-5xl font-medium` (36→48px) | `text-5xl sm:text-7xl font-semibold tracking-tighter` | `text-3xl xl:text-5xl font-semibold tracking-tight` | **36–56px**, `font-medium` to `font-semibold` |
| **H2 (section)** | `text-3xl font-medium` (30px) | `text-3xl md:text-4xl lg:text-5xl` | `text-3xl font-semibold` + optional `border-b` | **30–48px** |
| **H3 (card)** | `text-lg font-medium` (18px) | `text-xl font-semibold` | `text-2xl font-semibold` | **18–24px** |
| **Lead / subtitle** | `text-base sm:text-xl` (16→20px) | `text-base md:text-lg tracking-tight` | `text-base sm:text-lg` | **16–20px** |
| **Body** | `text-lg text-neutral-500` (marketing) | `text-base md:text-lg` | `leading-7` (16px, LH 28px) | **16px** default |
| **Small / meta** | `text-sm` (14px) | `text-sm text-muted-foreground` | `text-sm text-muted-foreground` | **14px** |
| **Eyebrow / badge** | `text-xs` (12px) | Announcement pills | Badge components | **12px**, often uppercase or in pill |

#### Dashboard / data (Tremor)

| Token | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `tremor-metric` | 30px (1.875rem) | 36px | semibold | KPI numbers |
| `tremor-title` | 18px (1.125rem) | 28px | medium | Card/section headers |
| `tremor-default` | 14px (0.875rem) | 20px | normal | Body, chart labels |
| `tremor-label` | 12px (0.75rem) | 16px | normal | Axis labels, form labels |

### Tracking and leading

| Pattern | Classes | When to use |
|---|---|---|
| Tight display | `tracking-tighter` or `tracking-[-0.02em]` | Hero H1, large section titles |
| UI subheads | `tracking-tight` | Subtitles, buttons, card titles |
| Balanced wrapping | `text-balance` | Headlines (all repos) |
| Readable body | `text-pretty` | Long subheads and paragraphs |
| Tight leading | `leading-[1.1]` to `leading-[1.15]` | Large display text |
| Card titles | `leading-none font-semibold` | shadcn CardTitle convention |

### Weights

- **Headlines:** `font-medium` (Dub) or `font-semibold` (Magic UI, shadcn)
- **UI labels / nav:** `font-medium`
- **KPI metrics:** `font-semibold`
- **Emphasis in hero:** `font-[550]` on keywords (Magic UI pattern)

---

## 2. Spacing

### Container widths

| Name | Max width | Horizontal padding | Source |
|---|---|---|---|
| **Wide shell** | 1280px (`max-w-screen-xl`) | `px-3 lg:px-10` | Dub `MaxWidthWrapper` |
| **Landing content** | 1024px (`max-w-screen-lg`) | `px-4 lg:px-4` | Dub landing layout |
| **Marketing container** | 1400px | `px-4 lg:px-8` | Magic UI / shadcn `container` |
| **Copy block** | 576px (`max-w-xl`) | `px-4` | Hero subtitles, section intros |
| **Medium rail** | 768px (`max-w-screen-md`) | — | Logo marquees |
| **Form / auth** | `max-w-sm` | `p-6 md:p-10` | shadcn login blocks |

**Pattern:** Constrain reading width (`max-w-xl`) inside a wider section container (`max-w-screen-lg` or `1400px`).

### Section vertical rhythm

| Spacing | Usage |
|---|---|
| `py-8 md:py-16 lg:py-20` | Hero / page header (shadcn) |
| `py-10 md:py-14` | Marketing sections (Magic UI) |
| `mt-20` | Between major landing sections (Dub) |
| `mt-32` | Before final CTA (Dub) |
| `gap-6` | Hero content stack |
| `gap-4` | Card grids, dashboard sections |
| `gap-2 xl:gap-4` | Page header internal stack |

### Component spacing

| Element | Padding / gap | Notes |
|---|---|---|
| **Card (shadcn)** | `py-6 px-6`, internal `gap-6` | Composable header/content/footer |
| **Card (Tremor)** | `p-6` (24px) | Flat single container |
| **Card (Dub list)** | `py-2.5 px-4` | Compact list items |
| **Feature card (Dub)** | `px-4 py-14 sm:px-12` | Marketing, generous vertical |
| **Bento cell (Magic UI)** | `p-4`, grid `gap-4`, row `22rem` | Fixed row height for alignment |
| **Buttons** | `h-9 px-4` (shadcn), `h-10` (Dub landing) | Primary actions 36–40px tall |
| **Nav** | `h-14` (56px) | Sticky header |
| **Footer** | `py-16`, grid `gap-8` | Multi-column links |

### Border radius scale

| Token | Value | Usage |
|---|---|---|
| Dub marketing panels | `rounded-2xl` (16px) | Hero, CTA containers |
| shadcn / Magic UI base | `--radius: 0.625rem` (10px) | Design token root |
| Cards | `rounded-xl` (12px) | shadcn, Magic UI, Dub app cards |
| Tremor cards | `rounded-tremor-default` (8px) | Dashboard density |
| Buttons / inputs | `rounded-lg` (8px) | Interactive controls |
| Pills / badges | `rounded-full` | Eyebrows, announcements |

---

## 3. Visual Hierarchy

### Color systems

Two approaches appear across the references:

#### A. Semantic tokens (app UI — Dub, shadcn, Magic UI)

CSS variables mapped to Tailwind utilities:

| Role | Light example | Tailwind class |
|---|---|---|
| Primary text | near-black | `text-foreground`, `content-emphasis` |
| Secondary text | gray-500–700 | `text-muted-foreground`, `content-default` |
| Tertiary / meta | gray-400 | `content-subtle`, `content-muted` |
| Surface | white / near-white | `bg-background`, `bg-card` |
| Muted surface | gray-50–100 | `bg-muted`, `bg-subtle` |
| Border | gray-200 | `border-border`, `border-subtle` |
| Accent / CTA | brand or `primary` | `bg-primary text-primary-foreground` |

shadcn and Magic UI use **oklch** color space for perceptually uniform theming. Dub uses **rgb** semantic tokens in `themes.css`.

#### B. Raw neutrals (marketing — Dub)

Landing pages often bypass semantic tokens:

- Page background: `bg-neutral-50/80`
- Panels: `bg-neutral-50`
- Headings: `text-neutral-900`
- Body: `text-neutral-700` / `text-neutral-500`
- Dividers: `border-neutral-200`, `divide-neutral-200`

**Pattern:** Semantic tokens for product UI; raw neutrals acceptable for marketing sections when you want a softer, editorial feel.

### Hierarchy techniques (ranked by frequency)

1. **Size + weight ladder** — H1 (4xl–7xl) → H2 (3xl–5xl) → H3 (lg–xl) → body (base) → meta (sm/xs)
2. **Color contrast** — 900/foreground → 700/500 → 400/muted
3. **Font family split** — display font on headlines only
4. **Width constraint** — narrow copy blocks centered in wide sections
5. **Eyebrow pills** — small bordered badge above section titles (`h-7 rounded-full border px-4 text-xs`)
6. **Uppercase mono labels** — partner/program context (`font-mono text-xs uppercase`)
7. **Depth without heavy shadows** — grid backgrounds, radial/conic gradient blurs (`blur-[100px]`), subtle borders
8. **Section backgrounds** — `section-soft` gradient (`from-background to-surface/40`) in shadcn blocks

### Status and semantic accents

| Purpose | Dub | Tremor / shadcn |
|---|---|---|
| Info | `bg-info`, `content-info` | `Callout` with `border-l-4` |
| Success | `bg-success` | Green-tinted callout |
| Warning / attention | `bg-warning`, `bg-attention` | — |
| Error | `bg-error` | `destructive` token |
| Card accent stripe | — | Tremor `border-l-4` / `border-t-4` on brand color |

---

## 4. Animations

### Philosophy

All references share a restraint principle:

- Motion should **support hierarchy**, not compete with content
- Max **2 high-motion effects** per hero viewport (Magic UI recipes)
- Animate **1–2 cards** in a feature grid, not every card
- Always provide **`motion-reduce`** fallbacks (Dub: `motion-reduce:animate-fade-in`)
- Preserve **text contrast** over animated backgrounds
- Marquees should **pause on hover/focus**

### Entrance animations

| Animation | Duration | Easing | Offset | Source |
|---|---|---|---|---|
| `slide-up-fade` | 0.4–1s | `cubic-bezier(0.16, 1, 0.3, 1)` | 2–20px Y | Dub landing |
| `blur-fade` | 0.4s | easeOut | 6px Y, 6px blur | Magic UI |
| `fade-in` | 0.2s | ease-out | — | Dub modals/tooltips |
| `fade-in-blur` | 0.5s | ease-out | 4px blur | Dub |
| `scale-in` | 0.2s | spring-like cubic | 0.95→1 scale | Dub popovers |
| `text-animate` stagger | 0.3–0.4s per unit | — | ±20px Y, 10px blur | Magic UI |

**Stagger pattern (Dub landing):**

```
Title     → delay 0ms
Subtitle  → delay 200ms
CTAs      → delay 300ms
```

Each uses `animate-slide-up-fade [--offset:20px] [animation-duration:1s] [animation-fill-mode:both]`.

### Ambient / decorative motion

| Effect | Duration | Use |
|---|---|---|
| Logo marquee | 22–90s linear | Social proof rails |
| Gradient shift | 5–8s | Text or background accents |
| Aurora / rainbow | 2–8s | CTA buttons, footer glow |
| Float | 4s | Decorative elements |
| Particles / grid patterns | continuous | Hero backgrounds (one per viewport) |

### Interaction micro-animations

| Interaction | Pattern |
|---|---|
| Card hover | `hover:drop-shadow-card-hover` or `hover:shadow-md transition duration-200` |
| Button press | `active:scale-[0.97]` with `motion-reduce` fallback |
| Color transitions | `transition-colors duration-75` to `duration-300` |
| Chevron nudge | `group-hover:translate-x-1` |
| Bento card hover | Content lifts (`-translate-y-10`), CTA fades in, background scales |
| Magic card spotlight | Mouse-following radial gradient, spring physics |
| Focus | `focus-visible:ring-[3px] ring-ring/50` |

### Overlay / panel motion (shadcn)

Radix + `tw-animate-css` patterns:

- Tooltips/popovers: `animate-in fade-in-0 zoom-in-95 slide-in-from-*-2`
- Sheets: open `duration-500`, close `duration-300`
- Accordion: `accordion-down/up` 300ms

### Framer Motion (when used)

Dub `STAGGER_CHILD_VARIANTS`: `y: 20→0`, spring, ~0.4s per child.

Magic UI `BlurFade`: viewport `once: true`, margin `-50px`, stagger `0.04 + index * delay`.

---

## 5. Card Design

### Card archetypes

#### A. Composable content card (shadcn — default foundation)

```
Card          → rounded-xl border bg-card shadow-sm flex flex-col gap-6 py-6
CardHeader    → px-6, grid, gap-2
CardTitle     → leading-none font-semibold
CardDescription → text-sm text-muted-foreground
CardContent   → px-6
CardFooter    → px-6
```

Best for: product features, pricing, forms, general UI.

#### B. Data / KPI card (Tremor + shadcn dashboard)

```
Card → ring-1 rounded-lg p-6 shadow-sm
  Flex (justify-between)
    Metric (30px semibold)
    BadgeDelta
  Text (14px secondary)
```

Best for: analytics, dashboards, stat summaries.

- shadcn dashboard variant adds: `bg-gradient-to-t from-primary/5 to-card`, container-query responsive metrics (`@[250px]/card:text-3xl`)

#### C. Marketing feature card (Dub)

- Grid-based with `divide-x` / `divide-y` instead of individual borders
- Large graphic area: `h-64 sm:h-[302px]`
- Conic gradient glow blob behind content (`blur-[50px] opacity-10`)
- CTA as mini-button: `rounded-lg border px-3 py-2 text-sm`

Best for: product capability showcases on landing pages.

#### D. Bento card (Magic UI)

```
rounded-xl, col-span responsive
Shadow: 0 0 0 1px rgba(0,0,0,.03), 0 2px 4px, 0 12px 24px
Row height: 22rem (fixed for alignment)
Structure: background slot + p-4 text + hover-reveal CTA
Hover: content lift, bg-black/3 overlay, background scale
```

Best for: interactive feature grids with visual demos inside each cell.

#### E. Effect-wrapped card (Magic UI)

Composition pattern — wrap shadcn `Card` inside an effect layer:

| Wrapper | Effect |
|---|---|
| `MagicCard` | Mouse-following gradient border or blurred orb |
| `NeonGradientCard` | Animated neon border (2px, 20px radius) |
| `WarpBackground` | Distorted grid behind content |
| `GlareHover` | Specular highlight on hover |

Best for: hero demos, highlight cards, premium feel on 1–2 key items.

#### F. List card (Dub)

| Variant | Style | Hover |
|---|---|---|
| `loose` | `border rounded-xl bg-white`, `gap-4` between items | `drop-shadow-card-hover` |
| `compact` | Stacked shared borders, `rounded-t/b-xl` on ends | `bg-neutral-50` |

Best for: settings lists, integration directories, link collections.

### Card design rules (consensus)

| Property | Recommendation |
|---|---|
| **Surface** | White or `bg-card` on subtle page background |
| **Border** | 1px `border` or `ring-1` — avoid heavy box shadows as primary depth |
| **Radius** | `rounded-xl` (12px) for marketing and general UI; `rounded-lg` (8px) for dense dashboards |
| **Padding** | `p-4` (compact) to `p-6` (standard) to `py-14 px-12` (feature showcase) |
| **Hover** | Subtle — shadow shift or background tint, not large elevation jumps |
| **Copy** | Short and scannable; `line-clamp-3` on descriptions in grid contexts |
| **Heights** | Keep consistent within a grid (`auto-rows-[22rem]` or fixed `h-[400px]` for charts) |

---

## 6. Landing Page Structure

### Canonical section order

Synthesized from Dub, Magic UI, and shadcn homepage patterns:

```
┌─────────────────────────────────────────┐
│  SiteBanner (optional announcement)      │
├─────────────────────────────────────────┤
│  Navigation (sticky, h-14)              │
├─────────────────────────────────────────┤
│  1. HERO                                 │
│     • Eyebrow / announcement pill        │
│     • H1 + subtitle (staggered entrance) │
│     • Primary + secondary CTA            │
│     • Visual anchor (1 per viewport)   │
├─────────────────────────────────────────┤
│  2. SOCIAL PROOF                         │
│     • Logo marquee or avatar clusters    │
│     • Optional ratings (G2, PH, etc.)    │
├─────────────────────────────────────────┤
│  3. FEATURES                             │
│     • Section intro (eyebrow + H2)     │
│     • 2-col grid or bento grid           │
│     • 1 full-width highlight card        │
├─────────────────────────────────────────┤
│  4. TESTIMONIALS (optional)             │
│     • Tweet cards, video grid, or quotes │
├─────────────────────────────────────────┤
│  5. CTA                                  │
│     • H2 + subtitle                      │
│     • Button pair                        │
│     • Customer logos                     │
├─────────────────────────────────────────┤
│  Footer (py-16, multi-column grid)      │
└─────────────────────────────────────────┘
```

### Section-by-section detail

#### Shell layout

```html
<!-- Dub pattern -->
<div class="flex min-h-screen flex-col justify-between bg-neutral-50/80">
  <Nav />
  <main>{sections}</main>
  <Footer />
</div>

<!-- Magic UI / shadcn pattern -->
<SiteBanner />
<SiteHeader />
<main>{sections}</main>
<SiteFooter />
```

#### 1. Hero

| Element | Pattern |
|---|---|
| Container | `rounded-2xl bg-neutral-50 p-6 sm:p-20` (Dub) or open section `py-5 md:py-14` (Magic UI) |
| Background | Grid pattern + radial gradient blur; OR single effect (`warp-background`, `animated-grid-pattern`) |
| Content width | `max-w-xl` centered or left-aligned → centered at `md` |
| CTAs | One primary + one secondary; stacked on mobile (`flex-col`), row on desktop |
| Animation | Staggered `slide-up-fade` or `blur-fade` on title → subtitle → buttons |

#### 2. Social proof

| Pattern | Implementation |
|---|---|
| Logo marquee | `Marquee` with `[--duration:40s]`, edge fade masks (`w-1/12` gradient) |
| Avatar clusters | `avatar-circles` for compact profile groups |
| Ratings row | Small logo strip above CTA (Dub: G2, Product Hunt, Trustpilot) |

#### 3. Features

| Pattern | Implementation |
|---|---|
| Section intro | Centered: eyebrow pill + H2 + paragraph in `max-w-xl` |
| Grid | 2-column with `divide-x divide-y` (Dub) or 3-column bento (Magic UI) |
| Highlight | One `col-span-2` or full-width card for flagship feature |
| Motion | `text-animate` or `word-rotate` on 1–2 cards only |

#### 4. Testimonials

| Pattern | Implementation |
|---|---|
| Tweet cards | `TweetCard` in masonry or horizontal scroll |
| Video grid | Responsive `grid-cols-1 md:grid-cols-6` with varied spans |
| Marquee quotes | Short copy only; pause on hover |

#### 5. Final CTA

| Element | Pattern |
|---|---|
| Container | Same visual treatment as hero (grid + gradient blur) |
| Content | Ratings → H2 → subtitle → buttons → logo marquee |
| Spacing | `mt-32` from previous section (Dub) |

#### Footer

- `py-16`, multi-column grid (`gap-8`)
- Column headers: `text-sm font-medium text-neutral-900`
- Links: `text-sm text-neutral-500`
- Top border radius: `rounded-2xl` (Dub marketing footer)

### Official Magic UI recipes

For concrete section stacks, see `magicui/skills/magic-ui/references/recipes.md`:

| Recipe | Stack |
|---|---|
| Hero with depth | `warp-background` + `blur-fade` + `shiny-button` |
| Trust rail | `marquee` + `avatar-circles` |
| Feature grid | `bento-grid` + `text-animate` on 1–2 cards |

### Responsive behavior

| Breakpoint | Behavior |
|---|---|
| Mobile | Stacked CTAs, single-column grids, left-aligned hero text |
| `sm` (640px) | Larger type (`text-5xl`), 2-column features |
| `md` (768px) | Centered hero, section padding increases |
| `lg` (1024px) | Full grid layouts, container padding settles |
| `xl` (1280px) | Maximum headline size, tighter tracking |
| `3xl` (1600px) | Magic UI container-wrapper max width |

Custom: Dub adds `xs: 420px` for fine-grained mobile control.

---

## 7. Cross-Cutting Patterns

### Technology stack (shared)

- **Tailwind CSS** (v3 config-based or v4 CSS-first)
- **CSS variables** for theming (oklch or rgb)
- **class-variance-authority (CVA)** for component variants
- **`cn()` utility** for conditional class merging
- **Radix UI** primitives for accessible overlays
- **Dark mode** via `class` strategy on `<html>`

### Accessibility checklist

- [ ] Interactive controls are keyboard-accessible
- [ ] Animated backgrounds do not reduce text contrast below WCAG AA
- [ ] Auto-scrolling content pauses on hover/focus
- [ ] `motion-reduce` fallbacks for entrance animations
- [ ] Images and avatars have alt text
- [ ] Focus rings visible (`focus-visible:ring-*`)
- [ ] No horizontal overflow on small screens

### Performance checklist

- [ ] Max one expensive animated background per viewport
- [ ] Avoid stacking particles + grid + aurora in the same section
- [ ] Lazy-load below-fold visuals and video embeds
- [ ] Prefer CSS animations over JS for decorative loops

---

## 8. Recommended Stack for WebSellCourt

Based on the reference analysis, a practical combination:

| Layer | Source | Rationale |
|---|---|---|
| **Foundation** | shadcn/ui (`ui`) | Composable primitives, token system, PageHeader |
| **Motion accents** | Magic UI (`magicui`) | Hero effects, bento grid, marquees — used sparingly |
| **Landing structure** | Dub (`dub`) | Section rhythm, staggered entrances, CTA patterns |
| **Dashboard (if needed)** | Tremor (`tremor-npm`) | KPI cards, chart typography, data density |

### Suggested defaults

| Token | Value |
|---|---|
| Base radius | `0.625rem` (10px) |
| Card radius | `rounded-xl` (12px) |
| Container | `max-w-[1400px] px-4 lg:px-8` |
| Section padding | `py-10 md:py-14` |
| H1 | `text-4xl sm:text-5xl xl:text-6xl font-semibold tracking-tighter text-balance` |
| Body | `text-base text-muted-foreground leading-7` |
| Card | shadcn composable card with `border shadow-sm` |
| Hero animation | `blur-fade` stagger OR `slide-up-fade` (not both) |
| Page background | `bg-background` with `section-soft` gradient sections |

---

## 9. Source File Index

### Dub
- `dub/packages/tailwind-config/tailwind.config.ts` — animations, fonts, keyframes
- `dub/packages/tailwind-config/themes.css` — semantic color tokens
- `dub/packages/ui/src/card-list/` — list card variants
- `dub/packages/ui/src/max-width-wrapper.tsx` — container
- `dub/apps/web/app/[domain]/page.tsx` — landing page composition
- `dub/apps/web/ui/placeholders/` — hero, features, CTA sections

### Magic UI
- `magicui/apps/www/styles/globals.css` — tokens, animation registry
- `magicui/apps/www/lib/fonts.ts` — Geist loading
- `magicui/apps/www/components/sections/` — marketing sections
- `magicui/apps/www/registry/magicui/` — bento-grid, magic-card, blur-fade, marquee
- `magicui/skills/magic-ui/references/recipes.md` — section recipes

### shadcn/ui
- `ui/apps/v4/app/globals.css` — design tokens, layout utilities
- `ui/apps/v4/components/page-header.tsx` — hero header pattern
- `ui/apps/v4/registry/new-york-v4/ui/card.tsx` — canonical card
- `ui/apps/v4/registry/new-york-v4/examples/typography-*.tsx` — type recipes
- `ui/apps/v4/app/(app)/(root)/page.tsx` — homepage structure

### Tremor
- `tremor-npm/tailwind.config.js` — tremor-specific tokens
- `tremor-npm/src/components/layout-elements/Card/Card.tsx` — dashboard card
- `tremor-npm/src/components/text-elements/` — Title, Metric, Text, Subtitle

---

*Generated from reference repository analysis. No implementation code included — use this guide when building WebSellCourt UI.*
