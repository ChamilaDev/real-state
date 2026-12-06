"use client";

import { Camera } from "lucide-react";
import { motion, type Variants } from "motion/react";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Tone } from "@/content/site-content";
import { clipReveal, viewportOnce } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";
import { cn } from "@/lib/utils";

const tones: Record<Tone, string> = {
  sage: "bg-tone-sage",
  stone: "bg-tone-stone",
  deep: "bg-tone-deep",
  clay: "bg-tone-clay",
  mist: "bg-tone-mist",
  sand: "bg-tone-sand",
  olive: "bg-tone-olive",
  dusk: "bg-tone-dusk",
};
const darkTones: Tone[] = ["deep", "dusk"];
const revealParent: Variants = { hidden: {}, show: {} };

const captionPlacements = {
  "bottom-left": "bottom-3.5 left-3.5",
  "bottom-right": "bottom-3.5 right-3.5",
  "top-right": "top-3.5 right-3.5",
  "top-left": "top-3.5 left-3.5",
} as const;

export type PhotoProps = {
  tone: Tone;
  /** Caption chip text on the placeholder; also the alt text fallback. */
  caption?: string;
  captionPlacement?: keyof typeof captionPlacements;
  /** Real image. Renders next/image (fill, object-cover) in the same box; the caption chip is then hidden. */
  src?: string;
  /** Alt text. Pass "" for a decorative photo. Defaults to the caption. */
  alt?: string;
  sizes?: string;
  priority?: boolean;
  /** Clip-path reveal from the top down: on first view (true / "view") or on mount ("load"). */
  reveal?: boolean | "view" | "load";
  /** Zoom to 1.06 when this photo or any ancestor with the `group` class is hovered. */
  zoom?: boolean;
  /** Size and shape come from here: aspect ratio or height, radius. */
  className?: string;
  /** Overlays: tags, buttons, captions. */
  children?: ReactNode;
};

/** Photo placeholder: flat tone block, soft top-to-bottom shade, small caption chip. */
export function Photo({
  tone,
  caption,
  captionPlacement = "bottom-left",
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  reveal,
  zoom,
  className,
  children,
}: PhotoProps) {
  const variants = useSafeVariants(clipReveal);
  const label = alt ?? caption ?? "";
  const dark = darkTones.includes(tone);

  const content = (
    <>
      <div
        className={cn(
          "photo-shade absolute inset-0",
          tones[tone],
          zoom && "transition-transform duration-1400 ease-out-expo group-hover:scale-[1.06]",
        )}
        {...(!src && (label ? { role: "img", "aria-label": label } : { "aria-hidden": true }))}
      >
        {src && <Image src={src} alt={label} fill sizes={sizes} priority={priority} className="object-cover" />}
      </div>
      {caption && !src && (
        <span
          aria-hidden
          className={cn(
            "absolute inline-flex items-center gap-[7px] rounded-full px-[11px] py-1.5 text-[11.5px] font-semibold tracking-[0.01em]",
            dark ? "bg-forest/72 text-white" : "bg-white/88 text-forest",
            captionPlacements[captionPlacement],
          )}
        >
          <Camera className="size-[13px]" strokeWidth={1.6} />
          {caption}
        </span>
      )}
      {children}
    </>
  );

  if (!reveal) return <div className={cn("group relative overflow-hidden", tones[tone], className)}>{content}</div>;

  // The viewport is watched on the unclipped outer box: an element clipped to nothing
  // never counts as intersecting, so the clip runs on an inner layer.
  return (
    <motion.div
      className={cn("group relative overflow-hidden", className)}
      variants={revealParent}
      initial="hidden"
      {...(reveal === "load" ? { animate: "show" } : { whileInView: "show", viewport: viewportOnce })}
    >
      <motion.div className={cn("absolute inset-0", tones[tone])} variants={variants}>
        {content}
      </motion.div>
    </motion.div>
  );
}
