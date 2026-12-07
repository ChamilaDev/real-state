"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

const schema = z.object({ email: z.email("Please enter a valid email address.") });
type Values = z.infer<typeof schema>;

type NewsletterFormProps = {
  /** "dark": footer on forest. "light": white pill on sage (Journal). */
  variant?: "dark" | "light";
  success?: string;
};

/** Newsletter: email pill + Subscribe. Validates, then shows a success state (no backend). */
export function NewsletterForm({ variant = "dark", success = "You’re in. The first letter arrives on Thursday." }: NewsletterFormProps) {
  const light = variant === "light";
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
          className={cn(
            "flex items-center gap-3 rounded-full border py-2 pr-5 pl-2",
            light ? "border-line bg-white" : "border-white/16 bg-white/6",
          )}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } }}
        >
          <motion.span
            className={cn(
              "inline-flex size-9 flex-none items-center justify-center rounded-full",
              light ? "bg-green text-white" : "bg-mint-dark text-forest",
            )}
            initial={{ scale: 0.6 }}
            animate={{ scale: [0.6, 1.08, 1], transition: { duration: 0.45, delay: 0.15, ease: easeOutExpo } }}
          >
            <Check aria-hidden className="size-[18px]" strokeWidth={2.2} />
          </motion.span>
          <span className={cn("text-[14px]", light ? "font-medium text-green" : "text-white")}>{success}</span>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={handleSubmit(() => setSent(true))}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
        >
          <div
            className={cn(
              "flex items-center gap-2 rounded-full border py-1.5 pr-1.5 pl-5 transition-colors",
              light
                ? cn("bg-white focus-within:border-green focus-within:shadow-halo", error ? "border-danger" : "border-line-2")
                : cn("bg-white/6 focus-within:border-mint-dark", error ? "border-mint-dark" : "border-white/16"),
            )}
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
              className={cn(
                "min-w-0 flex-1 bg-transparent text-[15px] focus-visible:outline-none",
                light ? "text-ink placeholder:text-ink-3" : "text-white placeholder:text-night-3",
              )}
              {...register("email")}
            />
            <Button type="submit" variant={light ? "primary" : "white"} size={light ? "sm" : "xs"}>
              Subscribe
            </Button>
          </div>
          {error && (
            <p id={`${id}-error`} className={cn("mt-2.5 pl-5 text-[13px] font-medium", light ? "text-danger" : "text-mint-dark")}>
              {error}
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
