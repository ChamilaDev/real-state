/** Join class names, skipping falsy values. */
export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

/** "1300 528 735" → "tel:1300528735" */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** Nav link is active on its own route and anything below it. */
export const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/**
 * Card hover: lifts 6px and fades in a soft shadow (450ms). Only translate and opacity animate:
 * the shadow sits on a ::before layer. The card must not clip its own overflow.
 */
export const liftClasses =
  "relative transition-[translate] duration-450 ease-out-expo hover:-translate-y-1.5 " +
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:shadow-lift " +
  "before:opacity-0 before:transition-opacity before:duration-450 hover:before:opacity-100";

/** Google Maps search link for an office address (a plain link, no map API). */
export const directionsHref = (lines: string[]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Laurel & Vale, ${lines.join(", ")}`)}`;
