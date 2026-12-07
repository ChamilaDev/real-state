import { agents, interiorImages, listings, propertyDetail, site, suburbs, type Listing, type Tone } from "@/content/site-content";
import { formatPrice } from "@/lib/listing-filters";

export type IconName = "pool" | "tree" | "sun" | "globe" | "file" | "leaf" | "shield" | "car" | "school" | "train" | "bath" | "bed";
export type Room = [name: string, size?: string];
export type Agent = (typeof agents)[number];

export type PropertyView = {
  listing: Listing;
  agent: Agent;
  agentEmail: string;
  suburbName: string;
  state: string;
  postcode: string;
  region: string;
  /** Mint tag (auction / open / availability) and brass "Listed n days ago". */
  eventTag: string;
  listedTag: string;
  internal?: string;
  headline: string;
  description: string[];
  gallery: { tone: Tone; caption: string; src?: string }[];
  photoCount: number;
  features: [IconName, string][];
  floorPlan: { note: string; ground: Room[]; upper?: Room[] };
  inspections: [day: string, time: string][];
  landmark: string;
  nearby: { icon: IconName; name: string; meta: string }[];
  repayment?: typeof propertyDetail.repayment;
  enquiryTopics: string[];
  suburbStats?: [string, string][];
  similar: Listing[];
};

const numberWords = ["no", "one", "two", "three", "four", "five", "six"];
const word = (n: number) => numberWords[n] ?? String(n);
const typeWord = (l: Listing) => l.type.toLowerCase();

/** "Mosman NSW 2088" → ["Mosman", "NSW", "2088"] */
export function splitSuburb(suburb: string) {
  const m = suburb.match(/^(.*)\s+(NSW|VIC)\s+(\d{4})$/);
  return m ? { suburbName: m[1], state: m[2], postcode: m[3] } : { suburbName: suburb, state: "", postcode: "" };
}

const featureRows: Record<string, [IconName, string]> = {
  Pool: ["pool", "Swimming pool"],
  Garden: ["tree", "Private garden"],
  "Water views": ["globe", "Water views"],
  Balcony: ["sun", "Balcony"],
  Study: ["file", "Study"],
};

const genericCaptions = ["Living room", "Kitchen and dining", "Main bedroom", "Outdoor space"];

function genericFloorPlan(l: Listing): PropertyView["floorPlan"] {
  const note = `Indicative only. ${l.area} total.`;
  const has = (f: string) => (l.features as string[]).includes(f);
  if (l.type === "Apartment") {
    return {
      note,
      ground: [
        ["Living & dining"], ["Kitchen"], ["Bathroom"], ["Laundry"],
        ["Main bedroom"], [l.beds >= 2 ? "Bedroom 2" : "Study nook"], [has("Balcony") ? "Balcony" : "Entry & storage"],
      ],
    };
  }
  return {
    note,
    ground: [
      ["Living & dining"], ["Kitchen"], ["Pantry"], ["Laundry"],
      [has("Study") ? "Study" : "Powder room"], ["Family room"], [l.cars >= 2 ? "Double garage" : l.cars === 1 ? "Garage" : "Courtyard"],
    ],
    upper: [
      ["Main suite"], ["Robe"], ["Ensuite"], ["Bedroom 2"],
      [l.beds >= 3 ? "Bedroom 3" : "Retreat"], ["Bathroom"], [has("Balcony") ? "Balcony" : "Terrace"],
    ],
  };
}

function similarTo(l: Listing) {
  return listings
    .filter((h) => h.slug !== l.slug && h.mode === l.mode)
    .sort((a, b) => Number(b.city === l.city) - Number(a.city === l.city) || a.featuredRank - b.featuredRank)
    .slice(0, 3);
}

/** One view model for every listing: the designed Mosman page from propertyDetail, the rest from their own fields. */
export function getPropertyView(slug: string): PropertyView | null {
  const listing = listings.find((l) => l.slug === slug);
  if (!listing) return null;
  const agent = agents.find((a) => a.slug === listing.agent) ?? agents[0];
  const agentEmail = `${agent.name.split(" ")[0].toLowerCase()}@${site.email.split("@")[1]}`;
  const { suburbName, state, postcode } = splitSuburb(listing.suburb);
  const listedTag = `Listed ${listing.daysListed} ${listing.daysListed === 1 ? "day" : "days"} ago`;
  const base = { listing, agent, agentEmail, suburbName, state, postcode, listedTag };

  if (slug === propertyDetail.slug) {
    const d = propertyDetail;
    return {
      ...base,
      region: d.region,
      eventTag: d.auction,
      internal: d.internal,
      headline: d.headline,
      description: d.description,
      gallery: d.gallery,
      photoCount: d.photoCount,
      features: d.features as [IconName, string][],
      floorPlan: { note: d.floorPlan.note, ground: d.floorPlan.rooms as Room[], upper: d.floorPlan.upper as Room[] },
      inspections: d.inspections as [string, string][],
      landmark: d.landmark,
      nearby: d.nearby as PropertyView["nearby"],
      repayment: d.repayment,
      enquiryTopics: d.enquiryTopics,
      suburbStats: d.suburbStats as [string, string][],
      similar: d.similar.flatMap((s) => listings.filter((h) => h.slug === s)),
    };
  }

  const rent = listing.mode === "rent";
  const suburb = suburbs.find((s) => s.name === suburbName);
  const featureList = listing.features.map((f) => f.toLowerCase());
  const withFeatures = featureList.length ? `, with ${featureList.slice(0, -1).join(", ")}${featureList.length > 1 ? " and " : ""}${featureList.at(-1)}` : "";
  const tones = [listing.tone, ...propertyDetail.gallery.map((g) => g.tone).filter((t) => t !== listing.tone)].slice(0, 5);
  // Cover first, then shared interiors rotated by the listing's position so neighbours differ.
  const n = listings.indexOf(listing);
  const pick = (list: string[]) => list[n % list.length];
  const gallerySources = [listing.src, pick(interiorImages.living), pick(interiorImages.kitchen), pick(interiorImages.bedroom), pick(interiorImages.outdoor)];
  const ourListingsHere = listings.filter((h) => splitSuburb(h.suburb).suburbName === suburbName).length;

  return {
    ...base,
    region: suburb ? suburb.region.replace(/\s·\s(NSW|VIC)$/, "") : listing.city,
    eventTag: listing.badge,
    headline: rent
      ? `A ${word(listing.beds)}-bedroom ${typeWord(listing)} to rent in ${suburbName}.`
      : `A ${word(listing.beds)}-bedroom ${typeWord(listing)} in ${suburbName}.`,
    description: [
      `${listing.address} is a ${word(listing.beds)}-bedroom, ${word(listing.baths)}-bathroom ${typeWord(listing)} on ${listing.area}${withFeatures}. ${
        listing.cars ? `There is parking for ${word(listing.cars)} ${listing.cars === 1 ? "car" : "cars"}.` : "There is no off-street parking."
      }`,
      rent
        ? `Available to lease at ${formatPrice(listing)}. Inspect at one of the times below or ask ${agent.name.split(" ")[0]} for a private viewing. You can apply once for every home we lease.`
        : `Ask ${agent.name.split(" ")[0]} for the price guide, the contract of sale and recent comparable sales in the street. Inspect at one of the times below or book a private viewing.`,
    ],
    gallery: tones.map((tone, i) => ({ tone, caption: i === 0 ? listing.photo : genericCaptions[i - 1], src: gallerySources[i] })),
    photoCount: 18 + listing.beds * 2,
    features: [
      ...listing.features.map((f) => featureRows[f]),
      ["bed", `${listing.beds} ${listing.beds === 1 ? "bedroom" : "bedrooms"}`],
      ["bath", `${listing.baths} ${listing.baths === 1 ? "bathroom" : "bathrooms"}`],
      ...(listing.cars ? [["car", `Parking for ${listing.cars}`] as [IconName, string]] : []),
    ],
    floorPlan: genericFloorPlan(listing),
    inspections: propertyDetail.inspections as [string, string][],
    landmark: `${suburbName} · ${listing.city}`,
    nearby: [
      { icon: "school", name: "Local schools", meta: "Catchment details from the agent" },
      { icon: "train", name: "Public transport", meta: `Buses and trains into the ${listing.city} CBD` },
      { icon: "tree", name: "Parks and cafés", meta: `A short walk in ${suburbName}` },
    ],
    repayment: rent ? undefined : propertyDetail.repayment,
    enquiryTopics: rent ? ["Inspection", "Application", "Lease terms", "Similar homes"] : propertyDetail.enquiryTopics,
    suburbStats: suburb
      ? [
          [suburb.median, "median house"],
          [String(ourListingsHere), ourListingsHere === 1 ? "home listed with us" : "homes listed with us"],
        ]
      : undefined,
    similar: similarTo(listing),
  };
}
