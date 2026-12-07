"use client";

import { Camera } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Tag } from "@/components/ui/Tag";
import { home } from "@/content/site-content";
import { fadeIn, kenBurns } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";

/** 680px rounded photo panel (tone deep, or hero.src) with a slow Ken Burns, dark fade and the H1. */
export function HomeHero() {
  const fade = useSafeVariants(fadeIn);
  const { hero } = home;

  return (
    <div className="relative h-[560px] overflow-hidden rounded-[28px] md:h-[640px] lg:h-[680px] lg:rounded-hero">
      <motion.div
        aria-hidden
        className="photo-shade absolute inset-0 bg-tone-deep"
        initial={kenBurns.initial}
        animate={kenBurns.animate}
        transition={kenBurns.transition}
      >
        {hero.src && <Image src={hero.src} alt="" fill priority sizes="100vw" className="object-cover" />}
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-forest/0 from-30% to-forest/55" />
      {/* A real photo is brighter than the placeholder: an extra wash keeps the white H1 and mint eyebrow above 4.5:1. */}
      {hero.src && <div aria-hidden className="absolute inset-0 bg-forest/30" />}

      <motion.div variants={fade} initial="hidden" animate="show" custom={1} className="absolute top-4 right-4 md:top-6 md:right-6">
        <Tag variant="dark">
          <Camera aria-hidden strokeWidth={1.6} />
          Photo · {hero.photo}
        </Tag>
      </motion.div>

      <div className="absolute inset-x-5 bottom-[136px] text-white md:inset-x-10 md:bottom-[150px] lg:inset-x-14">
        <Eyebrow onDark animate>
          {hero.eyebrow}
        </Eyebrow>
        <SplitHeadline
          as="h1"
          trigger="load"
          text={hero.title}
          accent={hero.accent}
          accentClassName="text-mint-dark"
          className="text-d1 mt-5 max-w-[1120px] text-white"
        />
      </div>
    </div>
  );
}
