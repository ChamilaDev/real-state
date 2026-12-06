"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { easeOutExpo } from "@/lib/motion";
import { useDialog, useMinWidth, useMounted } from "@/lib/use-dialog";
import { IconButton } from "./IconButton";

type SheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Sticky bottom bar (e.g. "Show 6 homes"). */
  footer?: ReactNode;
  /** Close automatically once the viewport is at least this wide (the desktop layout takes over). */
  closeAtMinWidth?: number;
};

/** Bottom sheet: slides up (400ms) over a fading scrim; locks scroll, traps focus, closes on Escape or scrim click. */
export function Sheet({ open, onClose, title, children, footer, closeAtMinWidth }: SheetProps) {
  const mounted = useMounted();
  const panel = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(open, panel, onClose);
  useMinWidth(open && closeAtMinWidth !== undefined, closeAtMinWidth ?? 0, onClose);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-forest/45"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.4 } }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-[28px] bg-white shadow-float"
            initial={{ y: "100%" }}
            animate={{ y: 0, transition: { duration: 0.4, ease: easeOutExpo } }}
            exit={{ y: "100%", transition: { duration: 0.3, ease: easeOutExpo } }}
          >
            <div className="flex flex-none items-center justify-between gap-4 border-b border-line px-5 py-4">
              <span aria-hidden className="absolute top-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-line-2" />
              <h2 id={titleId} className="text-h4">
                {title}
              </h2>
              <IconButton label="Close" size="sm" onClick={onClose} data-autofocus>
                <X strokeWidth={1.6} />
              </IconButton>
            </div>
            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5 py-6">
              {children}
            </div>
            {footer && <div className="flex-none border-t border-line bg-white px-5 py-4">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
