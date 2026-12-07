"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { IconButton } from "@/components/ui/IconButton";
import { Photo } from "@/components/ui/Photo";
import { easeOutExpo } from "@/lib/motion";
import { useDialog, useMounted } from "@/lib/use-dialog";
import type { GalleryPhoto } from "./Gallery";

type LightboxProps = {
  open: boolean;
  onClose: () => void;
  photos: GalleryPhoto[];
  index: number;
  onStep: (delta: number) => void;
  address: string;
};

const fade = { duration: 0.6, ease: "easeInOut" } as const;

/** Full-screen photo viewer on forest: ← / → step through the photos, Escape closes. */
export function Lightbox({ open, onClose, photos, index, onStep, address }: LightboxProps) {
  const mounted = useMounted();
  const panel = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(open, panel, onClose);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "ArrowRight") onStep(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onStep]);

  if (!mounted) return null;
  const photo = photos[index];

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[70] flex flex-col bg-forest text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.35 } }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
        >
          <div className="flex flex-none items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-6">
            <div className="min-w-0">
              <h2 id={titleId} className="truncate font-display text-[16px] font-medium">
                {address}
              </h2>
              <p className="num text-[13px] text-night-2" aria-live="polite">
                {index + 1} / {photos.length} · {photo.caption}
              </p>
            </div>
            <IconButton label="Close photos" variant="ghost-white" onClick={onClose} data-autofocus>
              <X strokeWidth={1.6} />
            </IconButton>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-5 pb-6 md:px-24 md:pb-10">
            <motion.div
              className="relative h-full max-h-[78vh] w-full max-w-[1200px] overflow-hidden rounded-card"
              initial={{ scale: 0.96 }}
              animate={{ scale: 1, transition: { duration: 0.5, ease: easeOutExpo } }}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={index}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: fade }}
                  exit={{ opacity: 0, transition: fade }}
                >
                  <Photo tone={photo.tone} caption={photo.caption} src={photo.src} alt={`${address}: ${photo.caption}`} sizes="100vw" className="size-full" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <IconButton
              label="Previous photo"
              variant="ghost-white"
              onClick={() => onStep(-1)}
              className="absolute bottom-10 left-8 md:top-1/2 md:bottom-auto md:left-6 md:-translate-y-1/2"
            >
              <ArrowLeft strokeWidth={1.6} />
            </IconButton>
            <IconButton
              label="Next photo"
              variant="ghost-white"
              onClick={() => onStep(1)}
              className="absolute right-8 bottom-10 md:top-1/2 md:right-6 md:bottom-auto md:-translate-y-1/2"
            >
              <ArrowRight strokeWidth={1.6} />
            </IconButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
