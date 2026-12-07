"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Mail, Phone } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { IconButton } from "@/components/ui/IconButton";
import { Photo } from "@/components/ui/Photo";
import { Stars } from "@/components/ui/Stars";
import { propertyPage } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import type { Agent } from "@/lib/property";
import { telHref } from "@/lib/utils";

const schema = z.object({
  topics: z.array(z.string()).min(1, "Pick at least one topic."),
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{8,}$/, "Please enter a phone number we can call."),
  message: z.string().trim().max(1000, "Please keep it under 1,000 characters.").optional(),
});
type Values = z.infer<typeof schema>;

type AgentEnquiryProps = { agent: Agent; email: string; topics: string[]; address: string; region: string };

const fill = (text: string, first: string) => text.replaceAll("{first}", first);

/** Agent card with an enquiry form: topic chips, contact fields, then a success state (no backend). */
export function AgentEnquiry({ agent, email, topics, address, region }: AgentEnquiryProps) {
  const first = agent.name.split(" ")[0];
  const [sent, setSent] = useState(false);
  const topicsLabel = useId();
  const defaultValues: Values = { topics: [topics[0]], name: "", email: "", phone: "", message: "" };
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues });

  return (
    <div id="enquiry" className="scroll-mt-28 rounded-panel border border-line bg-white p-6 shadow-lift sm:p-[26px]">
      <div className="flex items-center gap-3.5">
        <Photo tone={agent.tone} alt="" className="size-16 flex-none rounded-full" />
        <div className="min-w-0">
          <p className="text-[17px] font-medium">{agent.name}</p>
          <p className="text-[14px] text-ink-3">
            {agent.role} · {region}
          </p>
          <Stars className="mt-1" />
        </div>
      </div>
      <div className="mt-[18px] flex gap-2">
        <Button href={telHref(agent.phone)} variant="line" size="sm" className="grow">
          <Phone aria-hidden className="size-4" strokeWidth={1.6} />
          {agent.phone}
        </Button>
        <IconButton href={`mailto:${email}?subject=${encodeURIComponent(address)}`} label={`Email ${first}`}>
          <Mail strokeWidth={1.6} />
        </IconButton>
      </div>
      <hr className="my-[22px] border-line" />

      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            role="status"
            className="flex flex-col items-start gap-3 py-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } }}
          >
            <motion.span
              className="inline-flex size-14 items-center justify-center rounded-full bg-green text-white"
              initial={{ scale: 0.6 }}
              animate={{ scale: [0.6, 1.08, 1], transition: { duration: 0.45, delay: 0.15, ease: easeOutExpo } }}
            >
              <Check aria-hidden className="size-6" strokeWidth={2} />
            </motion.span>
            <p className="text-h4">{fill(propertyPage.sentTitle, first)}</p>
            <p className="text-[14px] text-ink-2">{fill(propertyPage.sentBody, first)}</p>
            <button
              type="button"
              onClick={() => {
                reset(defaultValues);
                setSent(false);
              }}
              className="cursor-pointer font-display text-[14px] font-medium text-green underline-offset-4 hover:underline"
            >
              Send another question
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            aria-label={propertyPage.enquiryTitle}
            onSubmit={handleSubmit(() => setSent(true))}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <h2 className="text-h4 text-[18px]">{propertyPage.enquiryTitle}</h2>
            <Controller
              name="topics"
              control={control}
              render={({ field, fieldState }) => (
                <fieldset className="mt-4" aria-describedby={fieldState.error ? `${topicsLabel}-error` : undefined}>
                  <legend id={topicsLabel} className="text-[13px] font-semibold">
                    {propertyPage.enquiryTopicsLabel}
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {topics.map((topic) => {
                      const on = field.value.includes(topic);
                      return (
                        <Chip
                          key={topic}
                          size="sm"
                          pressed={on}
                          onClick={() => field.onChange(on ? field.value.filter((t) => t !== topic) : [...field.value, topic])}
                        >
                          {topic}
                        </Chip>
                      );
                    })}
                  </div>
                  {fieldState.error && (
                    <p id={`${topicsLabel}-error`} className="mt-2 text-[13px] font-medium text-danger">
                      {fieldState.error.message}
                    </p>
                  )}
                </fieldset>
              )}
            />
            <div className="mt-[18px] flex flex-col gap-3">
              <Field label="Full name" error={errors.name?.message}>
                <Input type="text" autoComplete="name" {...register("name")} />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <Input type="email" autoComplete="email" {...register("email")} />
              </Field>
              <Field label="Phone" error={errors.phone?.message}>
                <Input type="tel" autoComplete="tel" {...register("phone")} />
              </Field>
              <Field label="Message" optional error={errors.message?.message}>
                <Textarea rows={3} {...register("message")} />
              </Field>
              <Button type="submit" arrow disabled={isSubmitting} className="mt-1">
                Send enquiry
              </Button>
              <p className="text-[12.5px] text-ink-3">{fill(propertyPage.replyNote, first)}</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
