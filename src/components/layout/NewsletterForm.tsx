"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { easeOutExpo } from "@/lib/motion";

const schema = z.object({ email: z.email("Please enter a valid email address.") });
type Values = z.infer<typeof schema>;

/** Footer newsletter: email pill + Subscribe on forest. Validates, then shows a success state (no backend). */
export function NewsletterForm() {
  const [sent, setSent] = useState(false);
  const id = useId();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });
  const error = errors.email?.message;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <motion.div
          key="sent"
          role="status"
          className="flex items-center gap-3 rounded-full border border-white/16 bg-white/6 py-2 pr-5 pl-2"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } }}
        >
          <motion.span
            className="inline-flex size-9 flex-none items-center justify-center rounded-full bg-mint-dark text-forest"
            initial={{ scale: 0.6 }}
            animate={{ scale: [0.6, 1.08, 1], transition: { duration: 0.45, delay: 0.15, ease: easeOutExpo } }}
          >
            <Check aria-hidden className="size-[18px]" strokeWidth={2.2} />
          </motion.span>
          <span className="text-[14px] text-white">You’re in. The first letter arrives on Thursday.</span>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={handleSubmit(() => setSent(true))}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
        >
          <div
            className={`flex items-center gap-2 rounded-full border bg-white/6 py-1.5 pr-1.5 pl-5 transition-colors focus-within:border-mint-dark ${
              error ? "border-mint-dark" : "border-white/16"
            }`}
          >
            <label htmlFor={id} className="sr-only">
              Email address
            </label>
            <input
              id={id}
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-error` : undefined}
              className="min-w-0 flex-1 bg-transparent text-[15px] text-white placeholder:text-night-3 focus-visible:outline-none"
              {...register("email")}
            />
            <Button type="submit" variant="white" size="xs">
              Subscribe
            </Button>
          </div>
          {error && (
            <p id={`${id}-error`} className="mt-2.5 pl-5 text-[13px] font-medium text-mint-dark">
              {error}
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
