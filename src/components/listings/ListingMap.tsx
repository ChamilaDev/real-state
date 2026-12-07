"use client";

import { Map as MapIcon, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { Photo } from "@/components/ui/Photo";
import { Tag } from "@/components/ui/Tag";
import type { City, Listing } from "@/content/site-content";
import { formatPrice } from "@/lib/listing-filters";
import { easeOutExpo } from "@/lib/motion";
import { MapPin } from "./MapPin";

const ZOOMS = [1, 1.35, 1.8];

type ListingMapProps = { items: Listing[]; city: City | "All" };

/** Flat stylised map (land, water, parks, white roads) with a price pin per result and a preview card. */
export function ListingMap({ items, city }: ListingMapProps) {
  const [picked, setPicked] = useState<string | null>(null);
  const [zoomIndex, setZoomIndex] = useState(0);
  const zoom = ZOOMS[zoomIndex];
  // First result is selected by default, and whenever the picked home drops out of the results.
  const selected = items.find((h) => h.slug === picked) ?? items[0];

  return (
    <div className="relative h-[560px] overflow-hidden rounded-[26px] border border-line bg-map-land md:h-[680px] lg:h-[760px]">
      <div className="absolute inset-0 transition-transform duration-500 ease-out-expo" style={{ transform: `scale(${zoom})` }}>
        <svg
          aria-hidden
          width="100%"
          height="100%"
          viewBox="0 0 900 760"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0"
        >
          <path d="M560 0 C600 120 690 150 760 230 C820 300 900 300 900 300 L900 0 Z" className="fill-map-water" />
          <path d="M900 420 C820 430 780 480 760 560 C740 640 800 700 900 720 Z" className="fill-map-water" />
          <path d="M0 640 C140 600 260 660 360 760 L0 760 Z" className="fill-map-water" />
          <path d="M120 120 h150 v110 h-150z M420 330 h120 v90 h-120z M620 520 h90 v80 h-90z" className="fill-map-park" />
          <g className="stroke-white" strokeWidth="10" fill="none" strokeLinecap="round">
            <path d="M0 300 C220 280 420 320 900 360" />
            <path d="M380 0 C400 220 360 480 420 760" />
            <path d="M0 520 C300 480 520 520 760 470" />
          </g>
          <g className="stroke-white" strokeWidth="4" fill="none" opacity=".9">
            <path d="M120 0 L180 760" />
            <path d="M0 160 L900 120" />
            <path d="M640 0 L560 760" />
            <path d="M0 420 L900 620" />
            <path d="M250 760 L520 0" />
          </g>
        </svg>
        <div role="group" aria-label="Homes on the map">
          {items.map((h) => (
            <MapPin key={h.slug} listing={h} zoom={zoom} selected={h.slug === selected?.slug} onSelect={() => setPicked(h.slug)} />
          ))}
        </div>
      </div>

      <div className="absolute top-[18px] left-[18px] flex items-center gap-2.5 rounded-full border border-line bg-white px-3.5 py-2">
        <MapIcon aria-hidden className="size-4" strokeWidth={1.6} />
        <span className="text-[14px] font-medium">{city === "All" ? "Sydney & Melbourne" : city}</span>
        <span className="text-[12.5px] text-ink-3">· {items.length} pins</span>
      </div>

      <div className="absolute top-[18px] right-[18px] flex flex-col gap-1.5">
        <IconButton label="Zoom in" onClick={() => setZoomIndex((z) => Math.min(z + 1, ZOOMS.length - 1))} disabled={zoomIndex === ZOOMS.length - 1}>
          <Plus strokeWidth={1.6} />
        </IconButton>
        <IconButton label="Zoom out" onClick={() => setZoomIndex((z) => Math.max(z - 1, 0))} disabled={zoomIndex === 0}>
          <Minus strokeWidth={1.6} />
        </IconButton>
      </div>

      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected.slug}
            className="absolute right-3 bottom-3 left-3 sm:right-auto sm:bottom-[18px] sm:left-[18px] sm:w-[440px]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOutExpo } }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
          >
            <Link
              href={`/property/${selected.slug}`}
              className="group flex items-center gap-4 rounded-[22px] border border-line bg-white p-3 shadow-float"
            >
              <Photo tone={selected.tone} src={selected.src} alt="" zoom sizes="140px" className="h-[96px] w-[112px] flex-none rounded-[14px] sm:h-[110px] sm:w-[140px]" />
              <div className="min-w-0">
                <Tag variant="mint">{selected.badge}</Tag>
                <p className="num mt-2 text-[21px] leading-tight text-forest">{formatPrice(selected)}</p>
                <p className="truncate text-[14px] font-medium text-ink">{selected.address}</p>
                <p className="truncate text-[12.5px] text-ink-2">
                  {selected.suburb} · {selected.beds} bed · {selected.baths} bath
                </p>
              </div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
