# Laurel & Vale pages

| Route | Page | Reference |
|---|---|---|
| / | Home | Main.dc.html |
| /buy | Homes for sale (filters, grid + map) | Listings.dc.html |
| /rent | Homes for rent (same page, mode = rent) | Listings.dc.html |
| /property/[slug] | Property detail (designed for `14-wattle-crescent-mosman`; every listing uses the template) | Property.dc.html |
| /projects | New projects | Projects.dc.html |
| /agents | Our agents | Agents.dc.html |
| /about | About | About.dc.html |
| /journal | Journal | Journal.dc.html |
| /contact | Contact (reads `?type=` to preselect the enquiry type) | Contact.dc.html |

Every page: `Nav` at the top, `Footer` at the bottom (Nav.dc.html, Footer.dc.html).

## Nav
88px, white with a bottom hairline. Logo (38px forest rounded square with a white roof line and two mint leaves + "Laurel & Vale", the "&" in leaf colour). Links: Buy, Rent, New projects, Agents, About, Journal (active = ink text + a 5px green dot under it). Right: phone 1300 528 735, a heart icon button with the saved-homes count, and the "Book an appraisal" primary button. On scroll past 40px it gets a soft shadow; it hides on scroll down and returns on scroll up. Mobile: full-screen forest menu with large Poppins links and both offices.

## Footer (forest)
CTA row: eyebrow "Thinking of selling?", d2 headline "Find out what your home is worth, from people who sell on your street.", buttons Free appraisal (white, arrow) + Find an agent (ghost-white). Then four columns: newsletter ("Get new listings before the weekend." + email pill with Subscribe), Sydney office, Melbourne office, Explore links. A giant "Laurel & Vale" wordmark in forest-2 bleeding off the bottom, then a darker legal bar.

## Home (/)
1. **Hero**: 680px rounded image panel (tone deep, Ken Burns) with a dark fade at the bottom, a photo caption chip top-right, eyebrow "Sydney · Melbourne · since 1999" and H1 "Homes worth staying **for.**" ("for." in mint-dark).
2. **Search panel** overlapping the hero bottom by ~104px: Buy / Rent / New projects segmented (changes the count line and the price label/value from `searchTabs`), fields Location, Property type, Price, Bedrooms, Search button → `/buy` or `/rent` with params.
3. **Intro**: eyebrow, d2 "We sell homes the way we’d want our own sold. *Patiently, honestly, and for the right price.*" (second sentence ink-3), lead paragraph and "Our story" link. Below: 4 stat columns split by hairlines (`homeStats`, counters).
4. **Featured homes** (sage): heading + "View all 214 homes" link + prev/next round buttons; 3 property cards (`featuredSlugs`) with working hearts.
5. **Explore by suburb**: heading + note; bento grid 4 columns × 2 rows: Mosman tile spans 2×2 (dark), four smaller tiles.
6. **Project spotlight** (forest): image with clip reveal and a floating white "Sales progress 70% sold" card; The Arbor text, 3 stats, Explore the project + Download brochure buttons. Below: "More new projects" row of 3 small horizontal cards.
7. **What we do**: heading and 4 service cards (Sell card is forest).
8. **Suburb marquee** between hairlines.
9. **Testimonial**: photo left; stars, Poppins 30px quote, client avatar + meta, prev/next and "01 / 06".
10. **Market notes** (sage): 3 journal teasers.

## Listings (/buy, /rent) — filter spec
**Header (sage):** breadcrumb, H1 "Homes for sale" / "Homes for rent", one-line description, Buy/Rent segmented (navigates between /buy and /rent and resets price). A white pill search bar: pin icon + "Search by suburb, postcode or school zone", city chips All / Sydney / Melbourne, "Saved homes (n)" line button, "Save this search" primary button (toast).

**Layout:** 300px filter panel + results column (gap 40px). Mobile: the panel becomes a bottom Sheet opened by a "Filters · n" button, with a sticky "Show N homes" button.

**Filter panel** (white panel, radius 24):
- Header "Filters" with a sliders icon + "Clear all" link.
- **Property type**: multi-select chips House, Apartment, Townhouse, Terrace.
- **Price** (buy) / **Weekly rent** (rent): single-select chips from `PRICE_OPTIONS[mode]`.
- **Bedrooms** Any/1+/2+/3+/4+/5+, **Bathrooms** Any/1+/2+/3+, **Car spaces** Any/1+/2+ as full-width segmented controls.
- **Features**: checkboxes Pool, Garden, Water views, Balcony, Study (a home must have ALL checked features).
- A sage "Not finding it?" well linking to the buyer list.

**Results column:**
- "**N** homes found" (N in green) + Grid / Map segmented.
- Sort chips: Featured, Newest, Price: low to high, Price: high to low.
- Active filter tags (mint, each with ×) + "Clear all" — only when any filter is set.
- **Grid**: 2 columns of property cards (badge, heart, price via `formatPrice`, facts), staggered rise; animated with `layout` when filters change.
- **Map**: 760px stylised map (land, water, parks, white roads), a white pill top-left "Sydney · N pins", zoom buttons top-right, a price pin per result at `listing.map` (% position) using `shortPrice`. Clicking a pin selects it; a preview card (photo, badge, price, address, beds/baths) sits bottom-left and links to the property. First result is selected by default.
- **Empty state**: icon tile, "No homes match all of those filters", advice, Clear filters + Join the buyer list.
- Pagination (1 2 3 … 18) as round buttons.
All of this is driven by `lib/listing-filters.ts` and the URL.

## Property detail (/property/[slug])
1. Breadcrumb + Back to results, Share (Web Share API or copy link + toast), Save (heart; toggles to filled "Saved").
2. **Gallery** 2:1 grid, 600px tall: main photo (clip reveal, caption chip, "1 / 32" counter, prev/next) + the other four photos as 2×2 thumbnails (click to swap into the main view with a cross-fade); buttons "All 32 photos" (opens a full-screen lightbox), Floor plan, Video.
3. Two columns (content + 400px aside):
   - Tags (auction, listed), H1 address, suburb lead; a key-facts row between hairlines: price guide (Poppins 36px) and bed/bath/garage/land with icons.
   - Headline + two description paragraphs + "Read full description" (expands).
   - Features: 2-column list of feature rows.
   - Floor plan: Ground/Upper segmented; a simple plan drawn in SVG on a sage panel; the note below.
   - Inspections: three selectable time cards; "Register for {selected}" dark button + "Request a private viewing".
   - Location: stylised map with a home pin and a "Balmoral Beach · 9 min walk" tag + nearby list (schools, bus, park).
   - **Repayment estimate** panel: deposit 10/20/30% and term 20/25/30 segmented; loan, deposit, total interest rows; forest result card with the monthly figure, loan/deposit split bar and "Talk to our finance partner". Uses `monthlyRepayment` (defaults give $23,488/month). Disclaimer below.
   - **Aside**: agent card (portrait, name, role, stars, phone button, email icon) with an enquiry form (topic chips, name, email, phone, message, Send enquiry → success state "Thanks, your enquiry is with Olivia."), then a sage suburb stats card.
4. **Similar homes nearby** (sage): 3 cards.

## New projects (/projects)
1. Hero: eyebrow, H1 "Buy before it’s **built.**", lead and 3 stats.
2. Featured project card (forest, 2 columns): image with "Selling now · 70% sold", The Arbor details, price grid, progress bar, Book a display suite visit + Brochure.
3. All developments (sage): filter chips All / Sydney / Melbourne / Selling now / Coming soon (Selling now includes Final release); 3-column project cards with status tag, place, name, kind + architect, price, completion, sold bar.
4. "Four checks before we list a project": heading left, 2×2 numbered cards right.

## Agents (/agents)
1. Hero: H1 "People who know your **street.**", lead; a pill bar with "Search by name or suburb" (filters live as you type) and chips All / Sydney / Melbourne / Sales / Leasing / Projects.
2. "Showing N of 42" + 4-column agent cards (4:5 portrait, office tag, name, role in green, area, stat line, Call + Message buttons).
3. Careers band (sage + photo).

## About (/about)
1. H1 "An independent agency, *still run by its founders.*" (second half ink-3).
2. Founders photo (620px, clip reveal), then the story headline and two paragraphs side by side.
3. Timeline (forest): 4 columns with big year, hairline, title and text.
4. "Four things we won’t compromise on": 4 value cards with icon tiles.
5. Leadership (sage): 4 portraits + "Meet all 42 agents".
6. Offices: two cards with photos and Directions buttons.

## Journal (/journal)
1. Hero: H1 "Market **notes.**" + lead.
2. Featured article (large image + text, author).
3. Latest articles (sage): category chips filter the 3-column grid.
4. Two cards: Suburb reports (forest, download) and The Thursday letter (sage, email + Subscribe → "You’re in.").

## Contact (/contact)
1. Two columns: H1 "Let’s **talk.**", lead and three contact rows (phone, email, message an agent) | a floating form panel: "I’m interested in" chips (`enquiryTypes`, the note changes), first/last name, email, phone; when Selling also property address + timing chips; message; privacy note; Send message → success state.
2. Visit us (sage): two office cards with a stylised map and pin.
3. FAQ: heading left, accordion right (first open).
