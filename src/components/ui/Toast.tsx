"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { easeOutExpo } from "@/lib/motion";
import { useMounted } from "@/lib/use-dialog";

type ToastState = { id: number; message: string } | null;

/**
 * Small confirmation toast. `show(message)` displays it for 3.2s.
 * Render `toast` once; it portals to <body> inside a polite live region.
 */
export function useToast() {
  const [state, setState] = useState<ToastState>(null);
  const show = useCallback((message: string) => setState({ id: Date.now(), message }), []);

  useEffect(() => {
    if (!state) return;
    const timer = window.setTimeout(() => setState(null), 3200);
    return () => window.clearTimeout(timer);
  }, [state]);

  return { show, toast: <ToastRegion state={state} /> };
}

function ToastRegion({ state }: { state: ToastState }) {
  const mounted = useMounted();
  if (!mounted) return null;
  return createPortal(
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-5">
      <AnimatePresence>
        {state && (
          <motion.div
            key={state.id}
            className="inline-flex items-center gap-3 rounded-full bg-forest py-2.5 pr-5 pl-2.5 text-[14.5px] text-white shadow-float"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOutExpo } }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.25 } }}
          >
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-mint-dark text-forest">
              <Check aria-hidden className="size-4" strokeWidth={2.2} />
            </span>
            {state.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
