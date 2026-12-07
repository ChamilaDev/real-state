// Laurel & Vale site content. Copy to src/content/site-content.ts.
// Fictional agency for a portfolio design: every person, address, price and figure here is invented.
// Replace [YOUR ABN] / [LICENCE] and all numbers with real ones before going live.

export type Tone = "sage" | "stone" | "deep" | "clay" | "mist" | "sand" | "olive" | "dusk";
export type Mode = "buy" | "rent";
export type PropertyType = "House" | "Apartment" | "Townhouse" | "Terrace";
export type Feature = "Pool" | "Garden" | "Water views" | "Balcony" | "Study";
export type City = "Sydney" | "Melbourne";

export const site = {
  name: "Laurel & Vale",
  legal: "Laurel & Vale Property Pty Ltd · ABN [YOUR ABN] · Licensed agent NSW [LICENCE] · VIC [LICENCE]",
  phone: "1300 528 735",
  email: "hello@laurelvale.com.au",
  nav: [
    { label: "Buy", href: "/buy" }, { label: "Rent", href: "/rent" }, { label: "New projects", href: "/projects" },
    { label: "Agents", href: "/agents" }, { label: "About", href: "/about" }, { label: "Journal", href: "/journal" },
  ],
  cta: { label: "Book an appraisal", href: "/contact?type=Selling" },
  offices: [
    { city: "Sydney", lines: ["Level 2, 180 Military Road", "Neutral Bay NSW 2089"], phone: "(02) 9000 4410", hours: "Mon–Fri 8:30–6 · Sat 9–4", tone: "sage" as Tone },
    { city: "Melbourne", lines: ["41 Toorak Road", "South Yarra VIC 3141"], phone: "(03) 9000 7720", hours: "Mon–Fri 8:30–6 · Sat 9–4", tone: "clay" as Tone },
  ],
  socials: ["Instagram", "LinkedIn"],
};

export const homeStats = [
  { value: 3800, suffix: "+", label: "homes sold since 1999" },
  { value: 2.4, prefix: "$", suffix: "B", decimals: 1, label: "in property sold" },
  { value: 19, suffix: " days", label: "average time on market" },
  { value: 101.8, suffix: "%", decimals: 1, label: "of vendor’s reserve, on average" },
];

// ───────── Home ─────────
export const home = {
  hero: { eyebrow: "Sydney · Melbourne · since 1999", title: "Homes worth staying", accent: "for.", photo: "Sydney Harbour at dusk", src: "/images/home/hero.jpg" },
  intro: {
    eyebrow: "Laurel & Vale",
    title: "We sell homes the way we’d want our own sold.",
    tail: "Patiently, honestly, and for the right price.",
    lead: "Twenty-six years on the North Shore, the Eastern Suburbs and Melbourne’s inner east. One agent from appraisal to keys, a marketing plan built for your street, and advice you can hold us to.",
  },
  featured: { eyebrow: "Just listed", title: "Featured homes" },
  suburbs: { eyebrow: "Neighbourhoods", title: "Explore by suburb", note: "Median prices from our own sales over the last 12 months, not portal estimates." },
  projects: { more: "More new projects" },
  services: { eyebrow: "What we do", title: "Whatever you’re moving towards, one team handles it." },
  journal: { eyebrow: "Journal", title: "Market notes" },
};

export const searchTabs = {
  Buy: { count: 214, note: "homes for sale this week", priceLabel: "Price", priceDefault: "$1M – $3M" },
  Rent: { count: 96, note: "homes for rent, inspections this Saturday", priceLabel: "Weekly rent", priceDefault: "$800 – $1,500" },
  "New projects": { count: 7, note: "developments selling now", priceLabel: "Price", priceDefault: "From $900K" },
} as const;

// ───────── Listings ─────────
export type Listing = {
  slug: string; address: string; suburb: string; city: City; mode: Mode; type: PropertyType;
  price: number; // AUD; weekly rent for mode "rent"
  beds: number; baths: number; cars: number; area: string; features: Feature[];
  tone: Tone; photo: string; src?: string; badge: string; daysListed: number; featuredRank: number;
  map: { x: number; y: number }; // % position on the stylised map
  agent: string; // agent slug
};
export const listings: Listing[] = [
  { slug: "14-wattle-crescent-mosman", address: "14 Wattle Crescent", suburb: "Mosman NSW 2088", city: "Sydney", mode: "buy", type: "House", price: 4850000, beds: 5, baths: 3, cars: 2, area: "812 m²", features: ["Pool", "Garden", "Water views", "Study"], tone: "sage", photo: "Garden facade", src: "/images/listings/mosman.jpg", badge: "New", daysListed: 2, featuredRank: 1, map: { x: 63, y: 26 }, agent: "olivia-chen" },
  { slug: "7-22-ocean-street-bondi", address: "7/22 Ocean Street", suburb: "Bondi NSW 2026", city: "Sydney", mode: "buy", type: "Apartment", price: 1690000, beds: 2, baths: 2, cars: 1, area: "104 m²", features: ["Water views", "Balcony"], tone: "mist", photo: "Ocean balcony", src: "/images/listings/bondi.jpg", badge: "Open Sat 10:15", daysListed: 6, featuredRank: 4, map: { x: 80, y: 52 }, agent: "aisha-rahman" },
  { slug: "3-bay-road-brighton", address: "3 Bay Road", suburb: "Brighton VIC 3186", city: "Melbourne", mode: "buy", type: "House", price: 5900000, beds: 5, baths: 4, cars: 3, area: "1,020 m²", features: ["Pool", "Garden", "Water views"], tone: "sand", photo: "Pool terrace", src: "/images/listings/brighton.jpg", badge: "Auction Sat 13 Dec", daysListed: 9, featuredRank: 2, map: { x: 34, y: 82 }, agent: "james-whitfield" },
  { slug: "38-rathdowne-street-carlton", address: "38 Rathdowne Street", suburb: "Carlton VIC 3053", city: "Melbourne", mode: "buy", type: "Terrace", price: 2150000, beds: 3, baths: 2, cars: 1, area: "210 m²", features: ["Garden", "Study"], tone: "clay", photo: "Victorian facade", src: "/images/listings/carlton.jpg", badge: "Price guide", daysListed: 12, featuredRank: 6, map: { x: 28, y: 44 }, agent: "marcus-webb" },
  { slug: "9-lantana-avenue-wahroonga", address: "9 Lantana Avenue", suburb: "Wahroonga NSW 2076", city: "Sydney", mode: "buy", type: "House", price: 3375000, beds: 4, baths: 3, cars: 2, area: "1,140 m²", features: ["Pool", "Garden", "Study"], tone: "olive", photo: "Rear garden", src: "/images/listings/wahroonga.jpg", badge: "New", daysListed: 3, featuredRank: 3, map: { x: 52, y: 12 }, agent: "ravi-menon" },
  { slug: "21-gipps-street-paddington", address: "21 Gipps Street", suburb: "Paddington NSW 2021", city: "Sydney", mode: "buy", type: "Terrace", price: 2780000, beds: 3, baths: 2, cars: 0, area: "180 m²", features: ["Garden"], tone: "stone", photo: "Courtyard", src: "/images/listings/paddington.jpg", badge: "Off-market preview", daysListed: 1, featuredRank: 5, map: { x: 72, y: 62 }, agent: "aisha-rahman" },
  { slug: "66-elgin-street-hawthorn", address: "66 Elgin Street", suburb: "Hawthorn VIC 3122", city: "Melbourne", mode: "buy", type: "Townhouse", price: 1940000, beds: 3, baths: 2, cars: 2, area: "240 m²", features: ["Garden", "Study"], tone: "mist", photo: "Kitchen and dining", src: "/images/listings/hawthorn.jpg", badge: "Open Sat 11:00", daysListed: 15, featuredRank: 8, map: { x: 44, y: 36 }, agent: "marcus-webb" },
  { slug: "11-kooyong-road-toorak", address: "11 Kooyong Road", suburb: "Toorak VIC 3142", city: "Melbourne", mode: "buy", type: "House", price: 4200000, beds: 4, baths: 3, cars: 2, area: "760 m²", features: ["Pool", "Garden"], tone: "dusk", photo: "Front gates", src: "/images/listings/toorak.jpg", badge: "Expressions of interest", daysListed: 20, featuredRank: 7, map: { x: 40, y: 58 }, agent: "marcus-webb" },
  { slug: "45-fitzroy-street-st-kilda", address: "45 Fitzroy Street", suburb: "St Kilda VIC 3182", city: "Melbourne", mode: "buy", type: "Apartment", price: 865000, beds: 2, baths: 1, cars: 1, area: "82 m²", features: ["Balcony"], tone: "sand", photo: "Light-filled living", src: "/images/listings/st-kilda.jpg", badge: "Price guide", daysListed: 26, featuredRank: 9, map: { x: 24, y: 70 }, agent: "james-whitfield" },
  { slug: "2-15-the-esplanade-manly", address: "2/15 The Esplanade", suburb: "Manly NSW 2095", city: "Sydney", mode: "rent", type: "Apartment", price: 1400, beds: 3, baths: 2, cars: 1, area: "168 m²", features: ["Water views", "Balcony"], tone: "mist", photo: "Living room to the beach", src: "/images/listings/manly.jpg", badge: "Available now", daysListed: 2, featuredRank: 1, map: { x: 74, y: 18 }, agent: "tom-gallagher" },
  { slug: "18-ridge-road-kew", address: "18 Ridge Road", suburb: "Kew VIC 3101", city: "Melbourne", mode: "rent", type: "House", price: 2100, beds: 4, baths: 3, cars: 2, area: "690 m²", features: ["Pool", "Garden", "Study"], tone: "olive", photo: "Garden pavilion", src: "/images/listings/kew.jpg", badge: "Inspect Sat 12:30", daysListed: 5, featuredRank: 2, map: { x: 46, y: 30 }, agent: "hannah-brooks" },
  { slug: "501-88-southbank-boulevard-southbank", address: "501/88 Southbank Boulevard", suburb: "Southbank VIC 3006", city: "Melbourne", mode: "rent", type: "Apartment", price: 1150, beds: 2, baths: 2, cars: 1, area: "96 m²", features: ["Balcony", "Water views"], tone: "stone", photo: "City view living", src: "/images/listings/southbank.jpg", badge: "Furnished option", daysListed: 8, featuredRank: 3, map: { x: 36, y: 50 }, agent: "hannah-brooks" },
  { slug: "6-30-ben-boyd-road-neutral-bay", address: "6/30 Ben Boyd Road", suburb: "Neutral Bay NSW 2089", city: "Sydney", mode: "rent", type: "Townhouse", price: 1250, beds: 3, baths: 2, cars: 1, area: "150 m²", features: ["Garden"], tone: "sand", photo: "Private courtyard", src: "/images/listings/neutral-bay.jpg", badge: "Pets considered", daysListed: 4, featuredRank: 4, map: { x: 62, y: 40 }, agent: "tom-gallagher" },
  { slug: "12-4-crown-street-surry-hills", address: "12/4 Crown Street", suburb: "Surry Hills NSW 2010", city: "Sydney", mode: "rent", type: "Apartment", price: 850, beds: 1, baths: 1, cars: 0, area: "58 m²", features: ["Balcony"], tone: "dusk", photo: "Loft bedroom", src: "/images/listings/surry-hills.jpg", badge: "Available 20 Dec", daysListed: 11, featuredRank: 5, map: { x: 70, y: 66 }, agent: "tom-gallagher" },
];
export const featuredSlugs = ["14-wattle-crescent-mosman", "3-bay-road-brighton", "2-15-the-esplanade-manly"];
export const listingTotals = { buy: 214, rent: 96 }; // agency-wide counts shown in copy; the sample list above is what filters run on

// Listings page copy (/buy, /rent).
export const listingsPage = {
  buy: { title: "Homes for sale", sub: "Houses, terraces and apartments across Sydney and Melbourne, updated every morning." },
  rent: { title: "Homes for rent", sub: "Rental homes with inspections this week. Apply once for every home we lease." },
  searchPlaceholder: "Search by suburb, postcode or school zone",
  well: { title: "Not finding it?", text: "40% of our sales happen before a listing goes online. Tell us what you want and we’ll call first.", link: "Join the buyer list", href: "/contact?type=Buying" },
  empty: { title: "No homes match all of those filters", text: "Try removing a feature or widening the price. Or join the buyer list and we’ll call you when one comes up." },
  pages: 18, // agency-wide result pages shown in the (visual-only) pagination
};

// Interior and outdoor photos shared by the generic property galleries (rotated per listing).
export const interiorImages = {
  living: ["/images/interiors/living-1.jpg", "/images/interiors/living-2.jpg"],
  kitchen: ["/images/interiors/kitchen-1.jpg", "/images/interiors/kitchen-2.jpg", "/images/interiors/kitchen-3.jpg"],
  bedroom: ["/images/interiors/bedroom-1.jpg", "/images/interiors/bedroom-2.jpg", "/images/interiors/bedroom-3.jpg", "/images/interiors/bedroom-4.jpg"],
  outdoor: ["/images/interiors/outdoor-1.jpg", "/images/interiors/outdoor-2.jpg"],
};

// Full detail for the designed property page. Other listings reuse the template with their own fields and generic copy.
export const propertyDetail = {
  slug: "14-wattle-crescent-mosman",
  auction: "Auction · Sat 20 Dec, 11:00am on site",
  listed: "Listed 2 days ago",
  internal: "386 m² internal",
  region: "Lower North Shore",
  landmark: "Balmoral Beach · 9 min walk",
  headline: "A garden house above Balmoral, a short walk to the beach.",
  description: [
    "Set on a quiet crescent on the high side of the street, this 1930s house has been rebuilt behind its original brick facade by Studio Foley. Living spaces open to a north-facing garden and a 12-metre pool, with glimpses of Middle Harbour from the upper floor.",
    "The ground floor runs as one long room: a kitchen in oak and honed marble, a dining space under a lantern skylight, and a family room with a wood fire. Upstairs, the main suite takes the whole east wing, with a dressing room and a balcony over the treetops.",
  ],
  gallery: [
    { tone: "sage" as Tone, caption: "Garden facade", src: "/images/listings/mosman.jpg" }, { tone: "stone" as Tone, caption: "Living room, north light", src: "/images/interiors/living-1.jpg" },
    { tone: "clay" as Tone, caption: "Kitchen and dining", src: "/images/interiors/kitchen-1.jpg" }, { tone: "mist" as Tone, caption: "Harbour view from main bedroom", src: "/images/interiors/bedroom-1.jpg" },
    { tone: "olive" as Tone, caption: "Pool and rear garden", src: "/images/interiors/outdoor-1.jpg" },
  ],
  photoCount: 32,
  features: [
    ["pool", "12 m heated pool"], ["tree", "Landscaped north garden"], ["sun", "North-facing living"], ["globe", "Middle Harbour glimpses"],
    ["file", "Study with built-ins"], ["leaf", "9.6 kW solar + battery"], ["shield", "Ducted air, alarm, video intercom"], ["car", "Double garage with EV charger"],
  ],
  floorPlan: { note: "Indicative only. Total 386 m² internal · 74 m² terraces · 812 m² land.", rooms: [["Living & dining", "9.8 × 6.2 m"], ["Kitchen", "5.4 × 4.1 m"], ["Pantry"], ["Laundry"], ["Study"], ["Family room"], ["Double garage"]],
    upper: [["Main suite", "5.8 × 4.6 m"], ["Dressing"], ["Ensuite"], ["Bedroom 2", "4.2 × 3.8 m"], ["Bedroom 3"], ["Bathroom"], ["Balcony"]] },
  inspections: [["Sat 13 Dec", "10:00 – 10:30am"], ["Wed 17 Dec", "5:30 – 6:00pm"], ["Sat 20 Dec", "10:00 – 10:30am"]],
  nearby: [
    { icon: "school", name: "Mosman Public School", meta: "In catchment · 650 m" },
    { icon: "school", name: "Mosman High School", meta: "In catchment · 1.4 km" },
    { icon: "train", name: "Bus to Wynyard, B1", meta: "4 min walk · 25 min to the CBD" },
    { icon: "tree", name: "Balmoral Park and beach", meta: "750 m" },
  ],
  repayment: { rate: 6.09, comparison: 6.13, depositOptions: [10, 20, 30], termOptions: [20, 25, 30], defaultDeposit: 20, defaultTerm: 30 },
  enquiryTopics: ["Price guide", "Inspection", "Contract of sale", "Similar homes"],
  suburbStats: [["$4.62M", "median house"], ["+6.8%", "annual growth"], ["24 days", "on market"], ["71%", "auction clearance"]],
  similar: ["9-lantana-avenue-wahroonga", "21-gipps-street-paddington", "7-22-ocean-street-bondi"],
};

/** Fixed copy on every property page ({first} = the agent's first name). */
export const propertyPage = {
  inspectionsIntro: "Pick a time and we’ll add it to your calendar with a reminder the morning before.",
  privateViewing: "Request a private viewing",
  preApproval: "Pre-approval in 48 hours",
  financeCta: "Talk to our finance partner",
  repaymentNote: "An estimate only, not a quote or credit advice. Your repayments depend on your lender, rate and circumstances.",
  enquiryTitle: "Ask about this home",
  enquiryTopicsLabel: "I’d like to know about",
  replyNote: "{first} usually replies within 2 hours on weekdays.",
  sentTitle: "Thanks, your enquiry is with {first}.",
  sentBody: "{first} will call or email within 2 hours on weekdays.",
  similarEyebrow: "You might also like",
  similarTitle: "Similar homes nearby",
};

export const suburbs = [
  { name: "Mosman", src: "/images/suburbs/mosman.jpg", region: "Lower North Shore · NSW", median: "$4.62M", note: "median house · 38 for sale", tone: "deep" as Tone, large: true },
  { name: "Bondi", src: "/images/suburbs/bondi.jpg", region: "Eastern Suburbs", median: "$1.85M", tone: "sage" as Tone },
  { name: "Carlton", src: "/images/suburbs/carlton.jpg", region: "Inner North · VIC", median: "$1.72M", tone: "clay" as Tone },
  { name: "Brighton", src: "/images/suburbs/brighton.jpg", region: "Bayside · VIC", median: "$3.95M", tone: "mist" as Tone },
  { name: "Paddington", src: "/images/suburbs/paddington.jpg", region: "Eastern Suburbs", median: "$2.68M", tone: "sand" as Tone },
];
export const marqueeSuburbs = ["Mosman", "Bondi", "Paddington", "Wahroonga", "Manly", "Carlton", "Hawthorn", "Brighton", "Kew"];

export const services = [
  { icon: "home", title: "Buy", text: "Early access to off-market homes, buyer briefings and honest guidance on price before auction day.", link: "Homes for sale", href: "/buy" },
  { icon: "trend", title: "Sell", text: "A campaign planned around your buyers, weekly vendor reports, and one agent from appraisal to settlement.", link: "Get an appraisal", href: "/contact?type=Selling", dark: true },
  { icon: "key", title: "Rent", text: "Book inspections online, apply once for every home we lease, and hear back within two working days.", link: "Homes for rent", href: "/rent" },
  { icon: "shield", title: "Manage", text: "Property management for 1,100 homes, with a dedicated manager and repairs approved inside 24 hours.", link: "Talk to leasing", href: "/contact?type=Property%20management" },
];

// Sample copy for the design — replace with real, consented reviews.
export const testimonials = [
  { quote: "Aisha told us the honest number at the first meeting, then beat it by $310,000 on auction day. We never once felt rushed.", name: "Claire & Dev Mehta", initials: "CM", meta: "Sold in Paddington · 4 weeks on market", photo: "Sold · 21 Gipps Street, Paddington", src: "/images/testimonials/paddington.jpg", tone: "stone" as Tone },
  { quote: "We’d been burnt by an inflated appraisal before. Olivia’s range was lower, and it was right: sold in nineteen days, $40,000 above the top of it.", name: "Priya Natarajan", initials: "PN", meta: "Sold in Cremorne · 19 days on market", photo: "Sold · Cremorne Point apartment", src: "/images/testimonials/cremorne.jpg", tone: "sand" as Tone },
  { quote: "Marcus sent a report every Monday without fail. When the first offer came in under reserve, he told us to wait, and he was right.", name: "Tom & Gabe Lindqvist", initials: "TL", meta: "Sold in Toorak · 5 weeks on market", photo: "Sold · Toorak garden house", src: "/images/testimonials/toorak.jpg", tone: "olive" as Tone },
];

// ───────── Projects ─────────
export type ProjectStatus = "Selling now" | "Final release" | "Coming soon";
export const featuredProject = {
  name: "The Arbor", place: "Crows Nest NSW", architect: "Halden Architects", residences: 64, reserved: 45, completion: "mid 2028",
  blurb: "Sixty-four homes around a planted courtyard by Halden Architects. Five minutes to Crows Nest metro, with a rooftop garden, residents’ lounge and 1:1 EV parking.",
  photo: "Render · The Arbor, north facade",
  src: "/images/projects/the-arbor.jpg",
  spotlight: "Sixty-four residences around a planted courtyard, five minutes’ walk from the new metro. Designed by Halden Architects, completing mid-2028.",
  highlights: [["$1.25M", "from, 2 bedroom"], ["1–4 bed", "apartments & sky homes"], ["2028", "estimated completion"]],
  prices: [["1 bedroom", "from $865,000"], ["2 bedroom", "from $1,250,000"], ["3 bedroom", "from $2,180,000"], ["Sky homes", "from $3,900,000"]],
};
export const projects: { name: string; place: string; city: City; status: ProjectStatus; kind: string; from: string; done: string; sold: number; tone: Tone; architect: string; src?: string }[] = [
  { name: "Elm & Field", src: "/images/projects/elm-and-field.jpg", place: "Hawthorn VIC", city: "Melbourne", status: "Selling now", kind: "28 townhomes", from: "From $1,940,000", done: "Completes late 2027", sold: 54, tone: "olive", architect: "Wardle & Pike" },
  { name: "Saltbush", src: "/images/projects/saltbush.jpg", place: "Cronulla NSW", city: "Sydney", status: "Selling now", kind: "42 apartments", from: "From $1,100,000", done: "Completes mid 2027", sold: 81, tone: "sand", architect: "Coast Studio" },
  { name: "Laneway House", src: "/images/projects/laneway-house.jpg", place: "Fitzroy VIC", city: "Melbourne", status: "Final release", kind: "18 lofts", from: "From $985,000", done: "Ready early 2027", sold: 89, tone: "clay", architect: "Rook Architects" },
  { name: "Parkline", src: "/images/projects/parkline.jpg", place: "Chatswood NSW", city: "Sydney", status: "Coming soon", kind: "96 apartments", from: "Register for pricing", done: "Launching Feb 2027", sold: 0, tone: "mist", architect: "Halden Architects" },
  { name: "The Orchard", src: "/images/projects/the-orchard.jpg", place: "Kew VIC", city: "Melbourne", status: "Coming soon", kind: "12 garden residences", from: "Register for pricing", done: "Launching Mar 2027", sold: 0, tone: "sage", architect: "Studio Foley" },
  { name: "Harbourside Row", src: "/images/projects/harbourside-row.jpg", place: "Balmain NSW", city: "Sydney", status: "Selling now", kind: "9 terraces", from: "From $3,250,000", done: "Completes 2028", sold: 33, tone: "stone", architect: "Marlowe Gray" },
];
export const projectStats = [["7", "projects selling"], ["612", "residences sold off the plan"], ["0", "projects we’ve sold that failed to complete"]];
export const projectsPage = {
  eyebrow: "New projects",
  title: "Buy before it’s", accent: "built.",
  lead: "We represent seven boutique developments across Sydney and Melbourne. Every one has been visited by our projects team before we agree to sell it.",
  featuredPhoto: "Render · The Arbor courtyard",
  featuredSrc: "/images/projects/the-arbor.jpg",
  visit: "Book a display suite visit",
  listEyebrow: "All developments", listTitle: "Selling and coming soon",
  filters: ["All", "Sydney", "Melbourne", "Selling now", "Coming soon"] as const,
  empty: "No developments match that filter right now.",
  checksEyebrow: "Off the plan, with us", checksTitle: "Four checks before we list a project.",
  checksLead: "Buying something that doesn’t exist yet takes trust. This is how we earn it.",
};
export const projectChecks = [
  ["Builder track record", "We only list builders with at least five completed projects and audited accounts."],
  ["Finance in place", "Construction funding confirmed in writing before a single reservation is taken."],
  ["Independent valuation", "Pricing is checked against comparable sales by a valuer we appoint, not the developer."],
  ["Quarterly site updates", "Photos, progress and timing from site every quarter until you collect your keys."],
];

// ───────── Agents ─────────
export type Team = "Sales" | "Leasing" | "Projects";
export const agents: { slug: string; name: string; initials: string; role: string; office: City; team: Team; area: string; count: number; days: number; phone: string; tone: Tone }[] = [
  { slug: "olivia-chen", name: "Olivia Chen", initials: "OC", role: "Principal", office: "Sydney", team: "Sales", area: "Mosman, Cremorne, Neutral Bay", count: 412, days: 17, phone: "0412 000 318", tone: "clay" },
  { slug: "marcus-webb", name: "Marcus Webb", initials: "MW", role: "Director of Sales", office: "Melbourne", team: "Sales", area: "Toorak, South Yarra, Armadale", count: 364, days: 21, phone: "0423 000 541", tone: "stone" },
  { slug: "aisha-rahman", name: "Aisha Rahman", initials: "AR", role: "Senior Sales Agent", office: "Sydney", team: "Sales", area: "Paddington, Woollahra, Bondi", count: 238, days: 15, phone: "0431 000 726", tone: "sand" },
  { slug: "ravi-menon", name: "Ravi Menon", initials: "RM", role: "Senior Sales Agent", office: "Sydney", team: "Sales", area: "Wahroonga, Turramurra, Pymble", count: 196, days: 22, phone: "0408 000 913", tone: "mist" },
  { slug: "james-whitfield", name: "James Whitfield", initials: "JW", role: "Sales Agent", office: "Melbourne", team: "Sales", area: "Brighton, Hampton, Sandringham", count: 127, days: 19, phone: "0415 000 264", tone: "sage" },
  { slug: "sophie-laurent", name: "Sophie Laurent", initials: "SL", role: "Projects Director", office: "Sydney", team: "Projects", area: "New developments, NSW & VIC", count: 612, days: 0, phone: "0402 000 857", tone: "olive" },
  { slug: "tom-gallagher", name: "Tom Gallagher", initials: "TG", role: "Head of Leasing", office: "Sydney", team: "Leasing", area: "Lower North Shore & Eastern Suburbs", count: 540, days: 9, phone: "0419 000 172", tone: "stone" },
  { slug: "hannah-brooks", name: "Hannah Brooks", initials: "HB", role: "Property Manager", office: "Melbourne", team: "Leasing", area: "Hawthorn, Kew, Carlton", count: 310, days: 11, phone: "0427 000 638", tone: "clay" },
];
export const agentTotal = 42;
export const agentsPage = {
  eyebrow: "Our agents",
  title: "People who know your", accent: "street.",
  lead: "Forty-two agents and property managers across two offices. Every one lives in or next to the suburbs they sell.",
  searchLabel: "Search by name or suburb",
  filters: ["All", "Sydney", "Melbourne", "Sales", "Leasing", "Projects"] as const,
  empty: "No agents match that search. Try a suburb nearby, or call the office on 1300 528 735.",
  careers: {
    eyebrow: "Careers",
    title: "Join an agency that still answers the phone.",
    lead: "We’re hiring a sales associate in Bondi and a property manager in Hawthorn. Salaried roles, shared commission, and no cold-calling quotas.",
    cta: "See open roles", href: "/contact?type=Something%20else",
    photo: "Photo · The Neutral Bay office", src: "/images/about/sydney-office.jpg", tone: "olive" as Tone,
  },
};
/** Card stat line: Sales → "412 sold · 17 days on market"; Leasing → "540 leased · 9 days to lease"; Projects → "612 sold · 7 projects". */

// ───────── About ─────────
export const about = {
  story: "Anna Laurel and David Vale opened a two-desk office on Military Road in 1999 with one listing and a promise to tell vendors the truth about price.",
  body: [
    "Twenty-six years later we’re 64 people across Sydney and Melbourne, and the promise hasn’t changed. We don’t buy listings with inflated appraisals, we don’t split vendors between juniors, and we don’t take on more homes than we can sell well.",
    "It means we say no more often than most agencies. It also means 94% of our vendors would list with us again, and most of our new business comes from people they’ve told.",
  ],
  timeline: [
    ["1999", "Mosman", "First office opens on Military Road. 31 homes sold in year one."],
    ["2008", "Melbourne", "Marcus Webb joins and opens South Yarra, covering the inner east and Bayside."],
    ["2016", "New projects", "A projects division for boutique developments. 612 residences sold so far."],
    ["2026", "3,800 homes", "$2.4B sold, 1,100 homes under management, and still two founders at the desk."],
  ],
  values: [
    ["compass", "Honest appraisals", "A price range backed by real sales, with the evidence in writing. Never a number to win the listing."],
    ["key", "One agent, start to finish", "The person who appraises your home runs every inspection, every negotiation and the auction."],
    ["chat", "Weekly reporting", "Every Monday: buyer numbers, feedback and offers, so you’re never chasing us for an update."],
    ["leaf", "Giving back", "1% of every commission goes to local housing charities. $3.1M donated since 2012."],
  ],
  leaders: [["Anna Laurel", "Co-founder & Managing Director", "clay"], ["David Vale", "Co-founder & Head of Auctions", "stone"], ["Marcus Webb", "Director, Melbourne", "sand"], ["Sophie Laurent", "Projects Director", "olive"]],
};

export const aboutPage = {
  eyebrow: "About Laurel & Vale",
  title: "An independent agency,", tail: "still run by its founders.",
  foundersPhoto: "Photo · Sydney Harbour at night, where the agency began in 1999",
  foundersSrc: "/images/about/sydney-skyline.jpg",
  timelineEyebrow: "Since 1999",
  valuesEyebrow: "How we work", valuesTitle: "Four things we won’t compromise on.",
  leadersEyebrow: "Leadership", leadersTitle: "The people in charge", allAgents: "Meet all 42 agents",
  officesEyebrow: "Our offices",
  officePhotos: { Sydney: "Photo · Neutral Bay office", Melbourne: "Photo · South Yarra office" },
  officeSrcs: { Sydney: "/images/about/sydney-office.jpg", Melbourne: "/images/about/melbourne-office.jpg" },
};

// ───────── Journal ─────────
export const featuredPost = { category: "Market report", title: "Spring 2026: what sold, what didn’t, and why the North Shore held up", excerpt: "Clearance rates, price movements and buyer behaviour from 318 of our own campaigns this spring, suburb by suburb.", mins: 12, date: "4 Dec 2026", author: "Olivia Chen", authorRole: "Principal, Lower North Shore", tone: "olive" as Tone, src: "/images/journal/featured.jpg" };
export const journalCategories = ["All", "Market", "Buying", "Selling", "Renting", "Suburbs"] as const;
export const posts = [
  { cat: "Selling", title: "Auction or private treaty? How we decide with every vendor", mins: 8, date: "2 Dec 2026", src: "/images/journal/auction.jpg", tone: "clay" as Tone },
  { cat: "Buying", title: "Buying off the plan in 2026: seven questions to ask before you sign", mins: 5, date: "27 Nov 2026", src: "/images/journal/off-the-plan.jpg", tone: "mist" as Tone },
  { cat: "Suburbs", title: "Why young families are choosing Wahroonga over the inner west", mins: 6, date: "20 Nov 2026", src: "/images/journal/wahroonga.jpg", tone: "olive" as Tone },
  { cat: "Renting", title: "How to stand out on a rental application (from the people reading them)", mins: 4, date: "14 Nov 2026", src: "/images/journal/renting.jpg", tone: "sand" as Tone },
  { cat: "Market", title: "Melbourne’s quiet recovery: Bayside and the inner east lead the way", mins: 7, date: "6 Nov 2026", src: "/images/journal/melbourne.jpg", tone: "stone" as Tone },
  { cat: "Selling", title: "The $8,000 pre-sale fix list that added $140,000 in Paddington", mins: 5, date: "30 Oct 2026", src: "/images/journal/pre-sale.jpg", tone: "sage" as Tone },
];

export const journalPage = {
  eyebrow: "Journal",
  title: "Market", accent: "notes.",
  lead: "What we’re seeing at auctions and inspections across Sydney and Melbourne, written by the agents running them.",
  featuredPhoto: "Photo · Aerial view over the suburbs",
  readReport: "Read the report",
  latestTitle: "Latest articles",
  reports: { title: "Suburb reports, free", text: "Median prices, days on market and recent sales for 40 suburbs, updated monthly from our own data.", cta: "Download a report", href: "/contact?type=Something%20else" },
  letter: { title: "The Thursday letter", text: "New listings and one useful article, every Thursday morning. Join 18,000 readers.", success: "You’re in. The first letter arrives this Thursday." },
};

// ───────── Contact ─────────
export const contactPage = {
  eyebrow: "Contact",
  title: "Let’s", accent: "talk.",
  lead: "Whether you’re selling, buying or renting, you’ll hear back from a real agent, not a call centre.",
  rows: [
    { icon: "phone", title: "1300 528 735", meta: "Mon–Fri 8:30am–6pm · Sat 9am–4pm", href: "tel:1300528735" },
    { icon: "mail", title: "hello@laurelvale.com.au", meta: "Replies within two working hours", href: "mailto:hello@laurelvale.com.au" },
    { icon: "chat", title: "Message an agent directly", meta: "Find your local agent", href: "/agents" },
  ],
  typesLabel: "I’m interested in",
  privacy: "We’ll only use your details to reply.",
  sentTitle: "Thanks, we’ve got it.",
  sentBody: "The right agent for your suburb will be in touch within two working hours.",
  sentBodyAgent: "{first} will be in touch within two working hours.",
  visitEyebrow: "Visit us",
  faqEyebrow: "Questions", faqTitle: "Before you get in touch",
};

export const enquiryTypes = {
  Selling: "We’ll match you with the agent who sells most in your suburb.",
  Buying: "Tell us what you’re after. 40% of our homes sell before they’re advertised.",
  Renting: "Looking for a home to rent? Our leasing team replies within one working day.",
  "Property management": "Switching managers is simpler than you think. We handle the handover.",
  "Something else": "Media, careers, partnerships or anything else.",
} as const;
export const sellingTimings = ["Within 3 months", "3–6 months", "Just curious"];
export const faqs = [
  ["How much does a free appraisal involve?", "A 45-minute visit from the agent who would sell your home, then a written price range with the recent sales behind it, usually within two days. There’s no obligation to list."],
  ["What are your selling fees?", "Our commission is agreed up front and depends on the home and campaign. We put every cost, including marketing, in one written proposal before you sign anything."],
  ["Do you sell outside Sydney and Melbourne?", "We cover the Lower and Upper North Shore, Northern Beaches, Eastern Suburbs and inner west in Sydney, and the inner east, inner north and Bayside in Melbourne."],
  ["How quickly do you reply?", "Within two working hours for sales enquiries and one working day for leasing. On weekends, our agents are at inspections, so replies can take until the evening."],
];
