"use client";

import { CalendarDays, CalendarPlus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { scrollToElement } from "@/components/layout/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { useToast } from "@/components/ui/Toast";
import { propertyPage, site, type City } from "@/content/site-content";
import { buildInspectionIcs, downloadFile } from "@/lib/ics";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Slot = [day: string, time: string];

type InspectionsProps = {
  slots: Slot[];
  slug: string;
  address: string;
  suburb: string;
  city: City;
  agentName: string;
};

/** Selectable time cards. Register confirms with a toast and offers an .ics file built in the browser. */
export function Inspections({ slots, slug, address, suburb, city, agentName }: InspectionsProps) {
  const [selected, setSelected] = useState(0);
  const [registered, setRegistered] = useState<number[]>([]);
  const { show, toast } = useToast();
  const [day, time] = slots[selected];
  const isRegistered = registered.includes(selected);

  const register = () => {
    setRegistered((r) => (r.includes(selected) ? r : [...r, selected]));
    show(`You’re registered for ${day}, ${time}`);
  };

  const addToCalendar = () => {
    const ics = buildInspectionIcs({
      slot: slots[selected],
      title: `Inspection: ${address}, ${suburb}`,
      location: `${address}, ${suburb}, Australia`,
      description: `Open inspection with ${site.name}. Questions? Call ${agentName} or ${site.phone}.`,
      uid: `${slug}@laurelvale.com.au`,
      timeZone: city === "Melbourne" ? "Australia/Melbourne" : "Australia/Sydney",
    });
    downloadFile(`inspection-${slug}-${day.toLowerCase().replace(/\s+/g, "-")}.ics`, ics);
  };

  return (
    <Reveal>
      <h3 className="text-h4 text-[22px]">Inspections</h3>
      <p className="mt-1.5 text-[15px] text-ink-2">{propertyPage.inspectionsIntro}</p>
      <div role="group" aria-label="Inspection times" className="mt-[18px] grid gap-3 sm:grid-cols-3">
        {slots.map(([d, t], i) => {
          const on = i === selected;
          return (
            <button
              key={d + t}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected(i)}
              className={cn(
                "flex cursor-pointer flex-col items-start gap-0.5 rounded-2xl border px-4 py-3.5 text-left transition-colors duration-200",
                on ? "border-green bg-mint shadow-[inset_0_0_0_1px_var(--color-green)]" : "border-line-2 bg-white hover:border-ink",
              )}
            >
              <span className="text-[12.5px] font-semibold tracking-[0.1em] text-green uppercase">{d}</span>
              <span className="font-medium">{t}</span>
              {registered.includes(i) && <span className="mt-1 text-[12.5px] text-ink-2">Registered</span>}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <AnimatePresence mode="wait" initial={false}>
          {isRegistered ? (
            <motion.div key="ics" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOutExpo } }}>
              <Button variant="dark" size="sm" onClick={addToCalendar}>
                <CalendarPlus aria-hidden className="size-4" strokeWidth={1.6} />
                Add to calendar (.ics)
              </Button>
            </motion.div>
          ) : (
            <motion.div key="register" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOutExpo } }}>
              <Button variant="dark" size="sm" onClick={register}>
                <CalendarDays aria-hidden className="size-4" strokeWidth={1.6} />
                Register for {day}, {time}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
        <Button
          href="#enquiry"
          variant="line"
          size="sm"
          onClick={(e) => {
            const target = document.getElementById("enquiry");
            if (!target) return;
            e.preventDefault();
            scrollToElement(target);
          }}
        >
          {propertyPage.privateViewing}
        </Button>
      </div>
      {toast}
    </Reveal>
  );
}
