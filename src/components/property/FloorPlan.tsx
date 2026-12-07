"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Segmented } from "@/components/ui/Segmented";
import type { Room } from "@/lib/property";
import { cn } from "@/lib/utils";

type Level = "Ground" | "Upper";
type Rect = [x: number, y: number, w: number, h: number];

// Seven-room layouts on a 720 × 360 board; content supplies the room names in this order.
const layouts: Record<Level, { rects: Rect[]; doors: string }> = {
  Ground: {
    rects: [[20, 20, 420, 200], [440, 20, 260, 120], [440, 140, 130, 80], [570, 140, 130, 80], [20, 220, 200, 120], [220, 220, 220, 120], [440, 220, 260, 120]],
    doors: "M180 220h40M440 70v36M500 140h36M600 220h40M220 280v36",
  },
  Upper: {
    rects: [[20, 20, 300, 200], [320, 20, 120, 100], [320, 120, 120, 100], [440, 20, 260, 200], [20, 220, 240, 120], [260, 220, 180, 120], [440, 220, 260, 120]],
    doors: "M320 50v36M362 120h36M200 220h40M260 260v36M560 220h40",
  },
};

type FloorPlanProps = { ground: Room[]; upper?: Room[]; note: string };

/** Ground / Upper toggle over a simple SVG plan on a sage panel. The first room is shaded as the main living space. */
export function FloorPlan({ ground, upper, note }: FloorPlanProps) {
  const [level, setLevel] = useState<Level>("Ground");
  const rooms = level === "Upper" && upper ? upper : ground;
  const { rects, doors } = layouts[level];
  const label = `${level === "Ground" && !upper ? "Floor" : `${level} floor`} plan`;

  return (
    <Reveal>
      <div id="floor-plan" className="flex flex-wrap items-center justify-between gap-4 scroll-mt-28">
        <h3 className="text-h4 text-[22px]">Floor plan</h3>
        {upper && <Segmented options={["Ground", "Upper"] as const} value={level} onChange={setLevel} label="Floor level" size="sm" />}
      </div>
      <div className="mt-[18px] rounded-panel bg-sage p-4 sm:p-7">
        <div data-lenis-prevent className="overflow-x-auto overscroll-x-contain">
          <div className="relative min-w-[560px]">
            {/* Reserve the plan's aspect ratio so the cross-fade doesn't collapse the panel. */}
            <div className="aspect-[2/1]" />
            <AnimatePresence initial={false}>
              <motion.svg
                key={level}
                viewBox="0 0 720 360"
                role="img"
                aria-label={`${label}: ${rooms.map(([name]) => name).join(", ")}`}
                className="absolute inset-0 block size-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.4 } }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
              >
                <g className="fill-white stroke-forest" strokeWidth={3}>
                  {rects.map(([x, y, w, h]) => (
                    <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />
                  ))}
                </g>
                <rect x={rects[0][0] + 2} y={rects[0][1] + 2} width={rects[0][2] - 4} height={rects[0][3] - 4} className="fill-green" opacity={0.1} />
                <path d={doors} className="stroke-white" strokeWidth={5} />
                <g className="font-sans" fontSize={14} textAnchor="middle">
                  {rects.map(([x, y, w, h], i) => {
                    const [name, size] = rooms[i] ?? [""];
                    const cx = x + w / 2;
                    const cy = y + h / 2;
                    return (
                      <g key={`${x}-${y}`}>
                        <text x={cx} y={size ? cy - 4 : cy + 5} className={cn("fill-forest", w >= 200 && "font-semibold")}>
                          {name}
                        </text>
                        {size && (
                          <text x={cx} y={cy + 15} className="fill-ink-2">
                            {size}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              </motion.svg>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-3.5 text-[12.5px] text-ink-3">{note}</p>
      </div>
    </Reveal>
  );
}
