# Laurel & Vale — prompts for Claude Code

Paste these **one at a time**, in order. After each one, check it in the browser (`npm run dev`) before pasting the next.

## Before you start
1. Unzip this pack into `E:\work\PORTFOLIO-PROJECTS\` and rename the folder to `laurel-vale`.
2. Keep `CLAUDE.md` directly inside that folder (not one level deeper).
3. Open a terminal there and run `claude`.
4. Don't rename `design-system`, `content` or `reference`; the prompts look for them by name.

Tip: use plan mode (Shift+Tab twice) for prompt 1. Run `/clear` between big pages if the session gets long; CLAUDE.md is re-read automatically.

---

## Prompt 1 — Project setup
```
Read CLAUDE.md, DESIGN.md, MOTION.md and PAGES.md first.

Set up the project in this folder (keep the existing docs and folders, don't create a subfolder):
- Next.js 15 App Router, TypeScript (strict), Tailwind CSS v4, ESLint, src/ directory, "@/*" alias.
- Install motion, lenis, lucide-react, react-hook-form, zod and @hookform/resolvers. No UI kit.
- Fonts with next/font/google: Poppins (400, 500, 600) as --font-poppins and Figtree (400–700) as --font-figtree, set on <html>.
- Replace src/app/globals.css with design-system/globals.css. Copy design-system/motion.ts to src/lib/motion.ts, design-system/listing-filters.ts to src/lib/listing-filters.ts and content/site-content.ts to src/content/site-content.ts.
- Add a SmoothScroll client provider with Lenis (off under prefers-reduced-motion).
- Add src/lib/saved-homes.ts: a small hook (useSavedHomes) that stores saved listing slugs in localStorage and syncs across components.
- Root layout: white background, ink text, metadata title template "%s · Laurel & Vale".
- Create route stubs for every route in PAGES.md.

Run npm run build and npm run lint and fix everything before you finish.
```

## Prompt 2 — UI components and a kit page
```
Build the shared components in src/components/ui exactly as DESIGN.md section 4 and MOTION.md describe:
Button (primary / dark / line / white / ghost-white, sizes default/sm/xs, optional arrow badge that slides and rotates on hover; works as a Link or a button), IconButton, TextLink (underline grows on hover), Chip (toggle with aria-pressed), Tag (white/green/mint/brass/dark), Segmented, Checkbox (role="checkbox", animated check), Field + Input + Textarea (label, error text, green focus halo), Photo (placeholder: tone name → flat colour block with a soft shade and a white caption chip, dark chip for deep/dusk; optional src renders next/image with object-cover; optional reveal and hover zoom), Eyebrow, SplitHeadline (word-by-word rise, supports an accent word and an ink-3 tail), Reveal (rise on scroll, once), Counter (counts up when in view, prefix/suffix/decimals), Marquee (CSS loop, edge fade, pause on hover), Stars, FavButton (heart that fills green with a pop and uses useSavedHomes).

Add a /kit page showing every component and variant so I can check them. Build and lint.
```

## Prompt 3 — Nav, mobile menu, footer, page transition
```
Build Nav, MobileMenu and Footer from PAGES.md (match reference/Nav.dc.html and reference/Footer.dc.html):
- Nav: logo mark as inline SVG, links with the active dot, phone, heart icon button showing the saved-homes count (badge), "Book an appraisal" button. Soft shadow after 40px of scroll; hides on scroll down, returns on scroll up.
- MobileMenu below 1024px: full-screen forest overlay, large Poppins links that stagger in, office details at the bottom, scroll lock, closes on route change and Escape.
- Footer: CTA row, four columns (newsletter form with a success state), giant wordmark, legal bar using site.legal.
- Page transition in app/template.tsx with pageEnter from lib/motion.ts.
Check at 390, 768 and 1440. Build and lint.
```

## Prompt 4 — Home
```
Build the Home page (/) section by section as PAGES.md describes, matching reference/Main.dc.html. Use content from site-content.ts and components from src/components/ui. Put sections in src/components/sections.

Must work: the Buy / Rent / New projects search tabs (count line and price field change; Search goes to /buy, /rent or /projects with the chosen params), hearts on the featured cards (saved homes), the Counter stats, the suburb bento grid linking to /buy?suburb=…, the project spotlight with its clip reveal and floating progress card, the marquee and the testimonial prev/next (cycle through 2–3 sample quotes).
Every section gets its motion from MOTION.md. Build and lint, then check mobile and desktop.
```

## Prompt 5 — Listings with advanced filters
```
Build /buy and /rent as ONE shared ListingsPage component (mode prop), matching reference/Listings.dc.html and the "Listings — filter spec" in PAGES.md exactly.

- All filter state lives in the URL. Read it with parseFilters(mode, searchParams), filter with applyFilters(listings, filters), and update the URL with router.replace(`?${toSearchParams(next)}`, { scroll: false }) on every change.
- Components in src/components/listings: FilterPanel, ActiveFilters (from activeTags), SortBar, ResultsGrid (motion layout + AnimatePresence, resultItem variants), PropertyCard (uses formatPrice and FavButton), ListingMap (stylised SVG map, MapPin with shortPrice, selected preview card), EmptyResults.
- The Buy/Rent segmented navigates between /buy and /rent and drops the price filter.
- Grid / Map toggle is also in the URL (?view=map). The "N homes found" number cross-fades when it changes.
- Mobile (< 1024px): FilterPanel moves into a bottom Sheet opened by a "Filters · n" button (n = active filters), with a "Show N homes" button.
- "Save this search" shows a toast. Pagination is visual only.
- Wrap the page body in <Suspense> because it reads search params.
Test: Sydney + Pool must show 2 homes (Mosman, Wahroonga); rent sorted by price low→high must show 850, 1150, 1250, 1400, 2100. Build and lint.
```

## Prompt 6 — Property detail
```
Build /property/[slug] (reference/Property.dc.html) with generateStaticParams for every listing and generateMetadata per listing. 14-wattle-crescent-mosman uses propertyDetail; other listings render the same template from their own fields (price, facts, features from listing.features, their agent) with generic description copy and the same gallery tones shifted. notFound() for unknown slugs.

Build in src/components/property: Gallery (main photo + 4 thumbnails of the OTHER photos; click to swap with a cross-fade; prev/next; counter; "All 32 photos" opens a full-screen lightbox with arrow keys and Escape), KeyFacts, Description (Read more expands), Features, FloorPlan (Ground/Upper toggle, SVG plan), Inspections (selectable time cards; Register shows a toast and offers an .ics download built in the browser), LocationCard, RepaymentCalculator (monthlyRepayment; the monthly figure animates to its new value), AgentEnquiry (react-hook-form + zod, topic chips, success state), SuburbStats, SimilarHomes.
Add JSON-LD (RealEstateListing) in the page head. Build and lint.
```

## Prompt 7 — Projects and Agents
```
Build /projects (reference/Projects.dc.html): hero with counters, the featured The Arbor card, filterable project cards (chips per PAGES.md, cards animate with layout + AnimatePresence), the "Four checks" section.
Build /agents (reference/Agents.dc.html): hero, the search pill (filters by name or area as you type) + team/office chips, "Showing N of 42", agent cards with the right stat line per team (see the comment in site-content.ts), careers band. Call buttons are tel: links; Message links to /contact?agent=<slug>.
Build and lint.
```

## Prompt 8 — About, Journal, Contact
```
Build /about (reference/About.dc.html), /journal (reference/Journal.dc.html) and /contact (reference/Contact.dc.html) following PAGES.md.
- Journal: category chips filter the grid with layout animations; newsletter form → "You’re in." state.
- Contact: enquiry type chips (preselect from ?type=), the selling-only fields appear with an animated height when Selling is chosen, react-hook-form + zod validation with inline errors, a fake 900ms submit, then the success state with a check pop and "Send another message". FAQ accordion with AnimatePresence (first item open, one open at a time, aria-expanded).
Build and lint.
```

## Prompt 9 — QA and polish
```
Do a full QA pass:
1. Compare every page with its reference file and fix layout, spacing, radius, type and copy differences.
2. Motion: check every item in MOTION.md; nothing animates twice; only transform/opacity/clip-path; reduced motion shows everything static with Lenis off.
3. Filters: every combination updates the URL, the back button restores the previous search, refreshing keeps it, and the empty state appears when nothing matches.
4. Responsive at 390, 768, 1024, 1440 and 1920 (filter Sheet on mobile, grids collapse, nav menu works).
5. Accessibility: one H1 per page, aria-pressed on chips, role="checkbox" on features, focus rings, focus trap in the Sheet, lightbox and menu, contrast ≥ 4.5:1, alt text on future images.
6. SEO: metadata + Open Graph on every page, sitemap.ts (including every property), robots.ts.
7. Remove or hide /kit, dead code and any `any`. Build and lint until clean.
List what you changed.
```

## Optional prompt 10 — Deploy
```
Prepare for Vercel: make sure npm run build passes, add a README with setup and scripts, init git with a sensible .gitignore and a first commit, then tell me the commands to push to a new GitHub repo and import it into Vercel.
```

---

## Adding real photos later
Every image is a `<Photo>`. Put files in `public/images/` and pass `src="/images/your-file.jpg"`; the colour block disappears and the reveal/zoom animations stay. For listings, add a `photos: string[]` field to each listing and pass the first one to the card.

## Before going live
Replace [YOUR ABN] and [LICENCE] in `site.legal`, the sample testimonial and every invented figure (sales numbers, suburb medians, agent stats) with real, verified ones.
