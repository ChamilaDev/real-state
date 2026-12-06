"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import { useSafeVariants } from "@/lib/use-safe-variants";
import { cn, isActive, telHref } from "@/lib/utils";
import { Logo } from "./Logo";
import { SavedHomesButton } from "./SavedHomesButton";
import { getLenis } from "./SmoothScroll";

type MobileMenuProps = {
  open: boolean;
  /** Close button and Escape: focus returns to the menu button. */
  onClose: () => void;
  /** Window grows past 1024px: close without moving focus. (Route changes are handled by Nav.) */
  onDismiss: () => void;
};

const overlay: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: easeOutExpo, when: "beforeChildren", staggerChildren: 0.06 } },
  exit: { opacity: 0, transition: { duration: 0.3, ease: easeOutExpo } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
};

const noop = () => () => {};
const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

/** Full-screen forest menu below 1024px. Locks scroll, traps focus, closes on Escape and route change. */
export function MobileMenu({ open, onClose, onDismiss }: MobileMenuProps) {
  const mounted = useMounted();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const overlayVariants = useSafeVariants(overlay);
  const itemVariants = useSafeVariants(item);

  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    getLenis()?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const focusable = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && onDismiss();

    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    panel.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      body.style.overflow = previousOverflow;
      getLenis()?.start();
    };
  }, [open, onClose, onDismiss]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-forest text-night-1"
          variants={overlayVariants}
          initial="hidden"
          animate="show"
          exit="exit"
        >
          <div className="wrap flex h-[72px] flex-none items-center gap-4">
            <Logo onDark />
            <span className="grow" />
            <SavedHomesButton onDark />
            <button
              type="button"
              data-autofocus
              aria-label="Close menu"
              onClick={onClose}
              className="inline-flex size-11 flex-none cursor-pointer items-center justify-center rounded-full bg-white text-forest transition-colors duration-250 hover:bg-mint"
            >
              <X aria-hidden className="size-5" strokeWidth={1.6} />
            </button>
          </div>

          <nav aria-label="Mobile" className="wrap flex-1 pt-8 pb-10">
            <ul>
              {[{ label: "Home", href: "/" }, ...site.nav].map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <motion.li key={link.href} variants={itemVariants} className="border-b border-white/12">
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-3 font-display text-[clamp(32px,8.4vw,52px)] leading-[1.15] font-medium tracking-[-0.03em] transition-colors duration-200",
                        active ? "text-mint-dark" : "text-white hover:text-mint-dark",
                      )}
                    >
                      {link.label}
                      {active && <span aria-hidden className="size-2 rounded-full bg-mint-dark" />}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-3">
              <Button href={site.cta.href} variant="white" arrow>
                {site.cta.label}
              </Button>
              <Button href={telHref(site.phone)} variant="ghost-white">
                {site.phone}
              </Button>
            </motion.div>
          </nav>

          <motion.div variants={itemVariants} className="flex-none border-t border-white/12 bg-forest-3">
            <div className="wrap grid gap-6 py-8 sm:grid-cols-2">
              {site.offices.map((office) => (
                <div key={office.city} className="flex flex-col gap-1.5">
                  <p className="text-[12.5px] font-semibold tracking-[0.12em] text-white uppercase">{office.city}</p>
                  <p className="text-[14px] leading-[1.5] text-night-2">
                    {office.lines[0]}
                    <br />
                    {office.lines[1]}
                  </p>
                  <a href={telHref(office.phone)} className="text-[14px] text-white hover:text-mint-dark">
                    {office.phone}
                  </a>
                  <p className="text-[12.5px] text-night-3">{office.hours}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
