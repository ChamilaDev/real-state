# Laurel & Vale — project rules for Claude Code

Laurel & Vale is the website of an independent real estate agency in Sydney and Melbourne (sales, rentals and new projects). Prices are in AUD.
It is a **front-end website only**: no CMS, no database, no backend, no map API. Listings and all content live in typed files in `src/content/`. Filters, saved homes and forms run on local state only (forms validate, then show a success state).

## Read these first
- `DESIGN.md` — the brand and design system. Follow it exactly. Premium, calm, green and white; nothing that looks like a template.
- `MOTION.md` — every animation, with timings.
- `PAGES.md` — every page, its route and its sections in order, including the full **listings filter spec**.
- `design-system/globals.css` — tokens and base styles. Copy to `src/app/globals.css`.
- `design-system/motion.ts` — shared animation variants. Copy to `src/lib/motion.ts`.
- `design-system/listing-filters.ts` — the filter, sort and price-format logic. Copy to `src/lib/listing-filters.ts`.
- `content/site-content.ts` — all copy and data. Copy to `src/content/site-content.ts`.
- `reference/*.dc.html` — the approved designs as HTML. Open the matching file in a browser before building a page and match its layout, sizes and copy. They use plain CSS from `reference/lv.css`; rebuild them with Tailwind and React components, don't paste the HTML.

## Stack
- **Next.js 15 (App Router) + React + TypeScript (strict)**
- **Tailwind CSS v4**
- **motion** (`motion/react`) for reveals, stagger, layout animations, hover and page transitions
- **lenis** for smooth scrolling
- `next/font/google` for **Poppins** (display, 400/500/600) and **Figtree** (body, 400–700)
- lucide-react icons (stroke 1.6)
- react-hook-form + zod for forms
- No UI kit. Build small components by hand.

## Folder structure
```
src/
  app/                 layout.tsx, page.tsx (home), buy/, rent/, property/[slug]/, projects/, agents/, about/, journal/, contact/
  components/layout/   Nav, MobileMenu, Footer, SmoothScroll (Lenis), PageTransition
  components/ui/       Button (primary/dark/line/white/ghost-white with arrow badge), IconButton, Chip, Tag, Segmented, Checkbox, Field/Input,
                       Photo (placeholder), Eyebrow, SplitHeadline, Reveal, Counter, Marquee, Stars, FavButton
  components/listings/ PropertyCard, FilterPanel, ActiveFilters, SortBar, ResultsGrid, ListingMap, MapPin, EmptyResults
  components/property/ Gallery, KeyFacts, Features, FloorPlan, Inspections, LocationCard, RepaymentCalculator, AgentEnquiry, SuburbStats
  components/sections/ one file per reusable section (SearchPanel, Stats, FeaturedHomes, SuburbGrid, ProjectSpotlight, Services, Testimonial, JournalTeasers, AppraisalCta…)
  content/site-content.ts
  lib/motion.ts, lib/listing-filters.ts, lib/saved-homes.ts, lib/utils.ts
```

## Rules
- Tokens only (`bg-forest`, `text-ink-2`, `bg-sage`…). No stray hex values in components (photo placeholder tones come from the `tone` names in content).
- **Photos:** use the `<Photo tone="sage" caption="Garden facade" />` placeholder everywhere: a flat tone block with a soft top-to-bottom shade and a small white caption chip. Every Photo takes `src?` so a real image drops in later via `next/image` with no layout change.
- **Filters live in the URL** (`/buy?type=House&beds=3&features=Pool`) so a search can be shared and the back button works. Parse with `parseFilters()` from `lib/listing-filters.ts`.
- **Saved homes** (heart) persist in localStorage via `lib/saved-homes.ts` and show a count in the nav heart.
- Headlines use `SplitHeadline` (word-by-word rise). Sections use `Reveal` on scroll. Respect `prefers-reduced-motion`: no movement, content simply visible.
- Accessible: semantic landmarks, one H1 per page, real buttons and links, labelled inputs, `aria-pressed` on toggle chips, `role="checkbox"` + `aria-checked` on feature toggles, visible focus rings (2px green offset), contrast ≥ 4.5:1.
- Responsive: perfect at 1440, 1024, 768 and 390. The filter panel becomes a bottom Sheet ("Filters · 3") on mobile; grids collapse to one column; the nav becomes a full-screen menu.
- SEO: `generateMetadata` per page and per property, plus JSON-LD (`RealEstateListing`) on property pages.
- Performance: animate only transform, opacity and clip-path; marquee uses CSS keyframes; lazy-load below-the-fold sections.
- After each step run `npm run build` and `npm run lint` and fix every error. No `any`.
