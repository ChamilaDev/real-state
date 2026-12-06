// Laurel & Vale listing filters. Copy to src/lib/listing-filters.ts.
// Pure functions: parse filters from URL search params, filter + sort listings, format prices.
import type { City, Feature, Listing, Mode, PropertyType } from "@/content/site-content";

export type Sort = "featured" | "newest" | "price-asc" | "price-desc";
export type Filters = {
  mode: Mode; city: City | "All"; types: PropertyType[]; price: string; // price option label
  beds: number; baths: number; cars: number; features: Feature[]; sort: Sort;
};

export const PROPERTY_TYPES: PropertyType[] = ["House", "Apartment", "Townhouse", "Terrace"];
export const FEATURES: Feature[] = ["Pool", "Garden", "Water views", "Balcony", "Study"];
export const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" }, { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" }, { value: "price-desc", label: "Price: high to low" },
];
/** Price options change with mode. [label, min (inclusive), max (exclusive)] */
export const PRICE_OPTIONS: Record<Mode, [string, number, number][]> = {
  buy: [["Any", 0, Infinity], ["Under $1.5M", 0, 1_500_000], ["$1.5M – $3M", 1_500_000, 3_000_000], ["$3M – $5M", 3_000_000, 5_000_000], ["$5M+", 5_000_000, Infinity]],
  rent: [["Any", 0, Infinity], ["Under $900", 0, 900], ["$900 – $1,500", 900, 1500], ["$1,500+", 1500, Infinity]],
};

export const defaultFilters = (mode: Mode): Filters => ({ mode, city: "All", types: [], price: "Any", beds: 0, baths: 0, cars: 0, features: [], sort: "featured" });

const list = <T extends string>(v: string | null, allowed: readonly T[]): T[] => (v ? v.split(",").filter((x): x is T => (allowed as readonly string[]).includes(x)) : []);
const int = (v: string | null) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0; };

export function parseFilters(mode: Mode, sp: URLSearchParams): Filters {
  const city = sp.get("city");
  const price = sp.get("price") ?? "Any";
  const sort = sp.get("sort") as Sort | null;
  return {
    mode,
    city: city === "Sydney" || city === "Melbourne" ? city : "All",
    types: list(sp.get("type"), PROPERTY_TYPES),
    price: PRICE_OPTIONS[mode].some(([l]) => l === price) ? price : "Any",
    beds: int(sp.get("beds")), baths: int(sp.get("baths")), cars: int(sp.get("cars")),
    features: list(sp.get("features"), FEATURES),
    sort: sort && SORTS.some((s) => s.value === sort) ? sort : "featured",
  };
}

export function toSearchParams(f: Filters): string {
  const sp = new URLSearchParams();
  if (f.city !== "All") sp.set("city", f.city);
  if (f.types.length) sp.set("type", f.types.join(","));
  if (f.price !== "Any") sp.set("price", f.price);
  if (f.beds) sp.set("beds", String(f.beds));
  if (f.baths) sp.set("baths", String(f.baths));
  if (f.cars) sp.set("cars", String(f.cars));
  if (f.features.length) sp.set("features", f.features.join(","));
  if (f.sort !== "featured") sp.set("sort", f.sort);
  return sp.toString();
}

export function applyFilters(all: Listing[], f: Filters): Listing[] {
  const [, min, max] = PRICE_OPTIONS[f.mode].find(([l]) => l === f.price) ?? PRICE_OPTIONS[f.mode][0];
  const out = all.filter((h) =>
    h.mode === f.mode && (f.city === "All" || h.city === f.city) && (f.types.length === 0 || f.types.includes(h.type)) &&
    h.price >= min && h.price < max && h.beds >= f.beds && h.baths >= f.baths && h.cars >= f.cars &&
    f.features.every((x) => h.features.includes(x)));
  const by: Record<Sort, (a: Listing, b: Listing) => number> = {
    featured: (a, b) => a.featuredRank - b.featuredRank, newest: (a, b) => a.daysListed - b.daysListed,
    "price-asc": (a, b) => a.price - b.price, "price-desc": (a, b) => b.price - a.price,
  };
  return out.sort(by[f.sort]);
}

/** Active filter tags with a label and the filters you get by removing that tag. */
export function activeTags(f: Filters): { label: string; without: Filters }[] {
  const tags: { label: string; without: Filters }[] = [];
  if (f.city !== "All") tags.push({ label: f.city, without: { ...f, city: "All" } });
  f.types.forEach((t) => tags.push({ label: t, without: { ...f, types: f.types.filter((x) => x !== t) } }));
  if (f.price !== "Any") tags.push({ label: f.mode === "rent" ? `${f.price} / wk` : f.price, without: { ...f, price: "Any" } });
  if (f.beds) tags.push({ label: `${f.beds}+ bed`, without: { ...f, beds: 0 } });
  if (f.baths) tags.push({ label: `${f.baths}+ bath`, without: { ...f, baths: 0 } });
  if (f.cars) tags.push({ label: `${f.cars}+ car`, without: { ...f, cars: 0 } });
  f.features.forEach((x) => tags.push({ label: x, without: { ...f, features: f.features.filter((y) => y !== x) } }));
  return tags;
}

const aud = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });
/** "$4,850,000" or "$1,400 / week" */
export const formatPrice = (h: Pick<Listing, "mode" | "price">) => (h.mode === "buy" ? aud.format(h.price) : `${aud.format(h.price)} / week`);
/** Short price for map pins: "$4.85M", "$865K", "$1,400/wk" */
export const shortPrice = (h: Pick<Listing, "mode" | "price">) =>
  h.mode === "rent" ? `${aud.format(h.price)}/wk` : h.price >= 1e6 ? `$${(h.price / 1e6).toFixed(2).replace(/\.?0+$/, "")}M` : `$${Math.round(h.price / 1000)}K`;

/** Monthly principal + interest repayment. */
export function monthlyRepayment(price: number, depositPct: number, years: number, ratePct: number) {
  const loan = price * (1 - depositPct / 100);
  const r = ratePct / 100 / 12, n = years * 12;
  const monthly = (loan * r) / (1 - Math.pow(1 + r, -n));
  return { loan, deposit: price - loan, monthly, totalInterest: monthly * n - loan };
}
