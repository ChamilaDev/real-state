"use client";

import { MapPin, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select } from "@/components/ui/Field";
import { Reveal } from "@/components/ui/Reveal";
import { Segmented } from "@/components/ui/Segmented";
import { listings, marqueeSuburbs, searchTabs } from "@/content/site-content";
import { PRICE_OPTIONS, PROPERTY_TYPES } from "@/lib/listing-filters";

type Tab = keyof typeof searchTabs;
const TABS = Object.keys(searchTabs) as Tab[];
const ROUTES: Record<Tab, string> = { Buy: "/buy", Rent: "/rent", "New projects": "/projects" };
/** Projects have no listing-filter price bands; these go to /projects as `price`. */
const PROJECT_PRICES = ["Any", "Under $1M", "$1M – $2M", "$2M+"];
const priceOptions = (tab: Tab) =>
  tab === "Buy" ? PRICE_OPTIONS.buy.map(([l]) => l) : tab === "Rent" ? PRICE_OPTIONS.rent.map(([l]) => l) : PROJECT_PRICES;
const BEDS = [0, 1, 2, 3, 4, 5];

/** "Mosman NSW 2088" → "Mosman" */
const suburbNames = Array.from(
  new Set([...marqueeSuburbs, ...listings.map((l) => l.suburb.replace(/\s+(NSW|VIC)\s+\d{4}$/, ""))]),
).sort();

/** Floating search panel over the hero: Buy / Rent / New projects, four fields, Search. */
export function SearchPanel() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("Buy");
  const [suburb, setSuburb] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("Any");
  const [beds, setBeds] = useState(0);
  const info = searchTabs[tab];

  const changeTab = (next: Tab) => {
    setTab(next);
    setPrice("Any"); // price bands differ per tab
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (suburb.trim()) params.set("suburb", suburb.trim());
    if (type) params.set("type", type);
    if (price !== "Any") params.set("price", price);
    if (beds) params.set("beds", String(beds));
    const query = params.toString();
    router.push(query ? `${ROUTES[tab]}?${query}` : ROUTES[tab]);
  };

  return (
    <Reveal trigger="load" delay={0.6} className="relative z-[2] mx-3 -mt-[104px] md:mx-6 lg:mx-10">
      <form
        role="search"
        aria-label="Search homes"
        onSubmit={onSubmit}
        className="rounded-3xl border border-line bg-white px-5 pt-5 pb-6 shadow-float md:px-6 md:pt-[22px]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented label="Search type" options={TABS} value={tab} onChange={changeTab} className="max-sm:w-full max-sm:[&>button]:flex-1" />
          <p className="text-[14px] text-ink-2" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={tab}
                className="inline-block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.3 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <b className="num font-semibold text-ink">{info.count}</b> {info.note}
              </motion.span>
            </AnimatePresence>
          </p>
        </div>

        <div className="mt-[18px] grid grid-cols-2 gap-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr_auto]">
          <Field label="Location" className="col-span-2 lg:col-span-1">
            <Input
              list="home-suburbs"
              placeholder="Mosman, Bondi, Hawthorn…"
              autoComplete="off"
              icon={<MapPin strokeWidth={1.6} />}
              value={suburb}
              onChange={(e) => setSuburb(e.target.value)}
            />
          </Field>
          <datalist id="home-suburbs">
            {suburbNames.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          <Field label="Property type">
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Any type</option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </Field>
          <Field label={info.priceLabel}>
            <Select value={price} onChange={(e) => setPrice(e.target.value)}>
              {priceOptions(tab).map((p) => (
                <option key={p} value={p}>
                  {p === "Any" ? (tab === "Rent" ? "Any rent" : "Any price") : tab === "Rent" ? `${p} / wk` : p}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Bedrooms">
            <Select value={beds} onChange={(e) => setBeds(Number(e.target.value))}>
              {BEDS.map((b) => (
                <option key={b} value={b}>
                  {b ? `${b}+` : "Any"}
                </option>
              ))}
            </Select>
          </Field>
          <div className="flex flex-col justify-end">
            <Button type="submit" className="w-full px-7">
              <Search aria-hidden className="size-[18px]" strokeWidth={1.6} />
              Search
            </Button>
          </div>
        </div>
      </form>
    </Reveal>
  );
}
