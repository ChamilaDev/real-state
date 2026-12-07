"use client";

import { ArrowLeft, ArrowRight, Camera, Layers, LayoutGrid, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { scrollToElement } from "@/components/layout/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Tag } from "@/components/ui/Tag";
import { useToast } from "@/components/ui/Toast";
import type { Tone } from "@/content/site-content";
import { clipReveal } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

export type GalleryPhoto = { tone: Tone; caption: string; src?: string };

type GalleryProps = {
  photos: GalleryPhoto[];
  photoCount: number;
  address: string;
  modeLabel: string;
  badge: string;
};

const darkTones: Tone[] = ["deep", "dusk"];
const fade = { duration: 0.6, ease: "easeInOut" } as const;

/**
 * Main photo (clip reveal on load) + the other photos as thumbnails. Picking a thumbnail
 * or prev/next cross-fades the main view; "All n photos" opens the lightbox.
 */
export function Gallery({ photos, photoCount, address, modeLabel, badge }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const { show, toast } = useToast();
  const reveal = useSafeVariants(clipReveal);
  const current = photos[index];
  const count = photos.length;
  const step = useCallback((d: number) => setIndex((i) => (i + d + count) % count), [count]);
  // Stable, so the lightbox's dialog effect (scroll lock, focus) doesn't re-run on every photo change.
  const closeLightbox = useCallback(() => setLightbox(false), []);

  return (
    <div className="mt-[22px] grid gap-3.5 lg:h-[600px] lg:grid-cols-[2fr_1fr]">
      <motion.div
        className="relative h-[360px] overflow-hidden rounded-panel bg-sage-2 md:h-[480px] lg:h-full"
        variants={reveal}
        initial="hidden"
        animate="show"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: fade }}
            exit={{ opacity: 0, transition: fade }}
          >
            <Photo
              tone={current.tone}
              src={current.src}
              alt={`${address}: ${current.caption}`}
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="size-full"
            />
            {/* Own caption chip: on phones it sits above the counter and arrows instead of beside them. */}
            {!current.src && (
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-[72px] left-[18px] inline-flex items-center gap-[7px] rounded-full px-[11px] py-1.5 text-[11.5px] font-semibold sm:bottom-[18px]",
                  darkTones.includes(current.tone) ? "bg-forest/72 text-white" : "bg-white/88 text-forest",
                )}
              >
                <Camera className="size-[13px]" strokeWidth={1.6} />
                Photo · {current.caption}
              </span>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute top-[18px] left-[18px] flex flex-wrap gap-1.5">
          <Tag variant="green">{modeLabel}</Tag>
          <Tag>{badge}</Tag>
        </div>
        <div className="absolute right-[18px] bottom-[18px] flex items-center gap-2">
          <Tag variant="dark" className="num" aria-live="polite">
            <span className="sr-only">Photo </span>
            {index + 1} / {photoCount}
          </Tag>
          <GalleryArrow label="Previous photo" onClick={() => step(-1)}>
            <ArrowLeft />
          </GalleryArrow>
          <GalleryArrow label="Next photo" onClick={() => step(1)}>
            <ArrowRight />
          </GalleryArrow>
        </div>
      </motion.div>

      <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 lg:grid-cols-2 lg:grid-rows-[1fr_1fr_64px]">
        {photos.map((photo, i) =>
          i === index ? null : (
            <motion.button
              key={photo.caption}
              layout
              transition={{ layout: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } }}
              type="button"
              aria-label={`Show photo: ${photo.caption}`}
              onClick={() => setIndex(i)}
              className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-[14px] opacity-86 transition-opacity duration-250 hover:opacity-100 sm:rounded-[18px] lg:aspect-auto"
            >
              <Photo tone={photo.tone} src={photo.src} alt="" sizes="200px" className="size-full" />
            </motion.button>
          ),
        )}
        <div className="col-span-4 mt-1 flex items-center gap-2 lg:col-span-2 lg:mt-0">
          <Button variant="dark" size="sm" className="grow" onClick={() => setLightbox(true)}>
            <LayoutGrid aria-hidden className="size-4" strokeWidth={1.6} />
            All {photoCount} photos
          </Button>
          <Button
            variant="line"
            size="sm"
            onClick={() => {
              const plan = document.getElementById("floor-plan");
              if (plan) scrollToElement(plan);
            }}
          >
            <Layers aria-hidden className="size-4" strokeWidth={1.6} />
            Floor plan
          </Button>
          <Button variant="line" size="sm" className="max-sm:px-3.5" onClick={() => show("The video tour is coming soon")}>
            <Play aria-hidden className="size-3.5" strokeWidth={1.6} />
            <span className="max-sm:sr-only">Video</span>
          </Button>
        </div>
      </div>

      <Lightbox
        open={lightbox}
        onClose={closeLightbox}
        photos={photos}
        index={index}
        onStep={step}
        address={address}
      />
      {toast}
    </div>
  );
}

function GalleryArrow({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-ink transition-colors duration-250 hover:bg-mint",
        "[&_svg]:size-4 [&_svg]:stroke-[1.6]",
      )}
    >
      {children}
    </button>
  );
}
