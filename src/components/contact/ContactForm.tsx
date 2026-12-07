"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, LoaderCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { contactPage, enquiryTypes, sellingTimings } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import type { Agent } from "@/lib/property";

export type EnquiryType = keyof typeof enquiryTypes;
export const ENQUIRY_TYPES = Object.keys(enquiryTypes) as EnquiryType[];

const schema = z
  .object({
    type: z.enum(ENQUIRY_TYPES as [EnquiryType, ...EnquiryType[]]),
    firstName: z.string().trim().min(1, "Please enter your first name."),
    lastName: z.string().trim().min(1, "Please enter your last name."),
    email: z.email("Please enter a valid email address."),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s()-]{8,}$/, "Please enter a phone number we can call."),
    address: z.string().trim(),
    timing: z.string(),
    message: z.string().trim().max(2000, "Please keep it under 2,000 characters."),
  })
  .superRefine((v, ctx) => {
    // The address only matters (and is only shown) when selling.
    if (v.type === "Selling" && v.address.length < 5) {
      ctx.addIssue({ code: "custom", path: ["address"], message: "Please enter the address of the property." });
    }
  });
type Values = z.infer<typeof schema>;

type ContactFormProps = { initialType?: EnquiryType; agent?: Agent; project?: string };

const heightFade = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1, transition: { height: { duration: 0.45, ease: easeOutExpo }, opacity: { duration: 0.35, delay: 0.1 } } },
  exit: { height: 0, opacity: 0, transition: { height: { duration: 0.35, ease: easeOutExpo }, opacity: { duration: 0.2 } } },
};

/** Floating enquiry panel: type chips with a changing note, contact fields, selling-only fields, then a success state. */
export function ContactForm({ initialType = "Selling", agent, project }: ContactFormProps) {
  const [sent, setSent] = useState(false);
  const noteId = useId();
  const timingLabel = useId();
  const first = agent?.name.split(" ")[0];
  const defaultValues: Values = {
    type: initialType,
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    timing: sellingTimings[0],
    message: project ? `I’m interested in ${project}.` : "",
  };
  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues });
  const type = watch("type");

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 900)); // stand-in for a real request
    setSent(true);
  };

  return (
    <div className="rounded-[28px] border border-line bg-white p-6 shadow-lift sm:p-10 lg:rounded-[30px]">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            role="status"
            className="flex flex-col items-start gap-4 py-6 sm:py-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <motion.span
              className="inline-flex size-[72px] items-center justify-center rounded-full bg-green text-white"
              initial={{ scale: 0.6 }}
              animate={{ scale: [0.6, 1.08, 1], transition: { duration: 0.5, delay: 0.15, ease: easeOutExpo } }}
            >
              <Check aria-hidden className="size-8" strokeWidth={2} />
            </motion.span>
            <h2 className="text-d3">{contactPage.sentTitle}</h2>
            <p className="text-lead text-[17px]">{first ? contactPage.sentBodyAgent.replace("{first}", first) : contactPage.sentBody}</p>
            <Button
              variant="line"
              size="sm"
              onClick={() => {
                reset({ ...defaultValues, type });
                setSent(false);
              }}
            >
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            aria-label="Enquiry"
            onSubmit={handleSubmit(onSubmit)}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            {agent && (
              <p className="mb-6 rounded-input bg-mint px-4 py-3 text-[14px] text-forest">
                Your message goes straight to <span className="font-semibold">{agent.name}</span>, {agent.role}.
              </p>
            )}
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <fieldset aria-describedby={noteId}>
                  <legend className="text-[13px] font-semibold">{contactPage.typesLabel}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ENQUIRY_TYPES.map((t) => (
                      <Chip key={t} pressed={field.value === t} onClick={() => field.onChange(t)}>
                        {t}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
              )}
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={type}
                id={noteId}
                className="mt-3.5 text-[14px] text-ink-2"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.3 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                {enquiryTypes[type]}
              </motion.p>
            </AnimatePresence>

            <div className="mt-[26px] grid gap-4 sm:grid-cols-2">
              <Field label="First name" error={errors.firstName?.message}>
                <Input type="text" autoComplete="given-name" {...register("firstName")} />
              </Field>
              <Field label="Last name" error={errors.lastName?.message}>
                <Input type="text" autoComplete="family-name" {...register("lastName")} />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <Input type="email" autoComplete="email" {...register("email")} />
              </Field>
              <Field label="Phone" error={errors.phone?.message}>
                <Input type="tel" autoComplete="tel" {...register("phone")} />
              </Field>
            </div>

            <AnimatePresence initial={false}>
              {type === "Selling" && (
                <motion.div key="selling" className="overflow-hidden" {...heightFade}>
                  {/* Padding inside the clipped box so focus halos aren't cut off. */}
                  <div className="px-1 pt-4 -mx-1">
                    <Field label="Property address" error={errors.address?.message}>
                      <Input type="text" autoComplete="street-address" placeholder="Start typing your address" {...register("address")} />
                    </Field>
                    <Controller
                      name="timing"
                      control={control}
                      render={({ field }) => (
                        <div role="group" aria-labelledby={timingLabel} className="mt-3.5 flex flex-wrap items-center gap-2 pb-1">
                          <span id={timingLabel} className="text-[12.5px] text-ink-3">
                            Timing:
                          </span>
                          {sellingTimings.map((t) => (
                            <Chip key={t} size="sm" pressed={field.value === t} onClick={() => field.onChange(t)}>
                              {t}
                            </Chip>
                          ))}
                        </div>
                      )}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <Field label="Message" optional error={errors.message?.message} className="mt-4">
              <Textarea rows={4} {...register("message")} />
            </Field>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-[300px] text-[12.5px] text-ink-3">{contactPage.privacy}</p>
              <Button type="submit" arrow={!isSubmitting} disabled={isSubmitting} aria-live="polite">
                {isSubmitting ? (
                  <>
                    <LoaderCircle aria-hidden className="size-4 animate-spin" strokeWidth={1.8} />
                    Sending…
                  </>
                ) : (
                  "Send message"
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
