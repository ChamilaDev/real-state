"use client";

import Lenis from "lenis";
import { useEffect } from "react";

let instance: Lenis | null = null;

/** The running Lenis instance, or null (reduced motion, or not mounted yet). */
export const getLenis = () => instance;

/** Scroll to an element, through Lenis when it is running. Room for the nav comes from the element's scroll-margin-top (both paths honour it). */
export function scrollToElement(el: HTMLElement) {
  const lenis = getLenis();
  if (!lenis) return el.scrollIntoView({ block: "start" });
  // Absolute target from the real scroll position, so a stale Lenis position can't skew it.
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  lenis.scrollTo(window.scrollY + el.getBoundingClientRect().top - margin);
}

/** Lenis smooth scrolling for the whole site. Stays off under prefers-reduced-motion. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const start = () => {
      if (instance || query.matches) return;
      instance = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
      const raf = (time: number) => {
        instance?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      instance?.destroy();
      instance = null;
    };

    const onChange = () => (query.matches ? stop() : start());

    start();
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return <>{children}</>;
}
