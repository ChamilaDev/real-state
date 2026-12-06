import { Fragment } from "react";
import { Marquee } from "@/components/ui/Marquee";
import { marqueeSuburbs } from "@/content/site-content";

/** Suburb names looping between hairlines (CSS, 40s, pauses on hover). Decorative. */
export function SuburbMarquee() {
  return (
    <div aria-hidden className="border-y border-line py-7">
      <Marquee trackClassName="gap-10 pr-10 md:gap-14 md:pr-14">
        {marqueeSuburbs.map((s) => (
          <Fragment key={s}>
            <span className="font-display text-[clamp(30px,3vw,40px)] font-medium tracking-[-0.03em] whitespace-nowrap text-forest">{s}</span>
            <span className="text-[22px] text-leaf">✦</span>
          </Fragment>
        ))}
      </Marquee>
    </div>
  );
}
