"use client";

import { Menu, Phone } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import { cn, isActive, telHref } from "@/lib/utils";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { SavedHomesButton } from "./SavedHomesButton";

export function Nav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Close the menu when the route changes (link click, back/forward).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButton.current?.focus();
  }, []);
  const dismissMenu = useCallback(() => setMenuOpen(false), []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    // Hide on the way down (once past the nav itself), return on any upward scroll.
    if (Math.abs(y - previous) > 2) setHidden(y > previous && y > 160);
  });

  return (
    <>
      <motion.header
        data-scrolled={scrolled || undefined}
        className={cn(
          "sticky top-0 z-50 border-b border-line bg-white",
          "after:pointer-events-none after:absolute after:inset-0 after:shadow-nav after:opacity-0 after:transition-opacity after:duration-300",
          "data-scrolled:after:opacity-100",
        )}
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: easeOutExpo }}
        // Keyboard users tabbing into a hidden nav bring it back.
        onFocusCapture={() => setHidden(false)}
      >
        <div className="wrap flex h-[72px] items-center gap-4 lg:h-[88px] lg:gap-6 xl:gap-9">
          <Logo />

          <nav aria-label="Main" className="ml-2 hidden items-center gap-6 lg:flex xl:ml-4 xl:gap-8">
            {site.nav.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-1.5 font-display text-[15px] font-medium transition-colors duration-200",
                    active ? "text-ink" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-dot"
                      aria-hidden
                      className="absolute -bottom-1 left-1/2 -ml-[2.5px] size-[5px] rounded-full bg-green"
                      transition={{ duration: 0.45, ease: easeOutExpo }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <span className="grow" />

          <a
            href={telHref(site.phone)}
            className="hidden items-center gap-2 text-[14px] font-medium text-ink transition-colors hover:text-green xl:inline-flex"
          >
            <Phone aria-hidden className="size-4" strokeWidth={1.6} />
            {site.phone}
          </a>
          <SavedHomesButton />
          <Button href={site.cta.href} size="sm" className="max-sm:hidden">
            {site.cta.label}
          </Button>
          <button
            ref={menuButton}
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
            className="inline-flex size-11 flex-none cursor-pointer items-center justify-center rounded-full bg-forest text-white transition-colors duration-250 hover:bg-green lg:hidden"
          >
            <Menu aria-hidden className="size-5" strokeWidth={1.6} />
          </button>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={closeMenu} onDismiss={dismissMenu} />
    </>
  );
}
