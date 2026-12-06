"use client";

import { useEffect, useSyncExternalStore, type RefObject } from "react";
import { getLenis } from "@/components/layout/SmoothScroll";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

type DialogOptions = {
  /** Return focus to whatever had it before opening (default true). */
  restoreFocus?: boolean;
};

/**
 * Modal behaviour for overlays (mobile menu, filter sheet): locks page scroll (and Lenis),
 * focuses [data-autofocus] or the first control, traps Tab inside, closes on Escape.
 */
export function useDialog(open: boolean, panel: RefObject<HTMLElement | null>, onClose: () => void, { restoreFocus = true }: DialogOptions = {}) {
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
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
      const focusable = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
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
    document.addEventListener("keydown", onKey);

    // The panel mounts in the same commit; focus it on the next frame.
    const frame = requestAnimationFrame(() => {
      const target = panel.current?.querySelector<HTMLElement>("[data-autofocus]") ?? panel.current?.querySelector<HTMLElement>(FOCUSABLE);
      target?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      body.style.overflow = previousOverflow;
      getLenis()?.start();
      if (restoreFocus && previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [open, panel, onClose, restoreFocus]);
}

const noop = () => () => {};
/** False during SSR and hydration, true after: gate portals to document.body. */
export const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

/** Calls `onMatch` when the viewport reaches `minWidth` (e.g. close a mobile-only overlay at 1024px). */
export function useMinWidth(active: boolean, minWidth: number, onMatch: () => void) {
  useEffect(() => {
    if (!active) return;
    const query = window.matchMedia(`(min-width: ${minWidth}px)`);
    const onChange = () => query.matches && onMatch();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [active, minWidth, onMatch]);
}
