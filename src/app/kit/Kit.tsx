"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, ChevronRight, Heart, Mail, MapPin, Phone, Search, SlidersHorizontal, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Chip } from "@/components/ui/Chip";
import { Counter } from "@/components/ui/Counter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FavButton } from "@/components/ui/FavButton";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { IconButton } from "@/components/ui/IconButton";
import { Marquee } from "@/components/ui/Marquee";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Segmented } from "@/components/ui/Segmented";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Stars } from "@/components/ui/Stars";
import { Tag, type TagVariant } from "@/components/ui/Tag";
import { TextLink } from "@/components/ui/TextLink";
import { homeStats, marqueeSuburbs, type Feature, type PropertyType, type Tone } from "@/content/site-content";
import { FEATURES, PROPERTY_TYPES } from "@/lib/listing-filters";
import { useSavedHomes } from "@/lib/saved-homes";

const tones: Tone[] = ["sage", "stone", "deep", "clay", "mist", "sand", "olive", "dusk"];
const lightVariants: ButtonVariant[] = ["primary", "dark", "line"];
const sizes: ButtonSize[] = ["default", "sm", "xs"];
const tags: TagVariant[] = ["white", "green", "mint", "brass", "dark"];

function Section({ title, children, dark, sage }: { title: string; children: ReactNode; dark?: boolean; sage?: boolean }) {
  return (
    <section className={dark ? "bg-forest py-16 text-night-1" : sage ? "bg-sage py-16" : "py-16"}>
      <div className="wrap">
        <h2 className={`text-h4 mb-8 ${dark ? "text-night-1" : ""}`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-4">
      <span className="w-28 flex-none text-[12.5px] font-semibold uppercase tracking-[0.12em] text-ink-3">{label}</span>
      {children}
    </div>
  );
}

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  message: z.string().min(10, "A few more words, please (10 characters or more)."),
});
type FormValues = z.infer<typeof schema>;

function DemoForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (sent) return <p className="text-lead">Thanks, your enquiry is with Olivia.</p>;

  return (
    <form noValidate onSubmit={handleSubmit(() => setSent(true))} className="grid max-w-[560px] gap-5">
      <Field label="Name" error={errors.name?.message}>
        <Input autoComplete="name" {...register("name")} />
      </Field>
      <Field label="Email" error={errors.email?.message} hint="We’ll never share it.">
        <Input type="email" autoComplete="email" icon={<Mail strokeWidth={1.6} />} {...register("email")} />
      </Field>
      <Field label="Message" error={errors.message?.message}>
        <Textarea {...register("message")} />
      </Field>
      <div>
        <Button type="submit" arrow>
          Send enquiry
        </Button>
      </div>
    </form>
  );
}

export function Kit() {
  const [types, setTypes] = useState<PropertyType[]>(["House"]);
  const [mode, setMode] = useState<"Buy" | "Rent" | "New projects">("Buy");
  const [beds, setBeds] = useState(3);
  const [view, setView] = useState<"Grid" | "Map">("Grid");
  const [features, setFeatures] = useState<Feature[]>(["Pool"]);
  const [replay, setReplay] = useState(0);
  const { count, clear } = useSavedHomes();

  const toggleType = (t: PropertyType) => setTypes((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));
  const toggleFeature = (f: Feature) => setFeatures((s) => (s.includes(f) ? s.filter((x) => x !== f) : [...s, f]));

  return (
    <main>
      <header className="wrap pt-20 pb-6">
        <Eyebrow animate>Internal</Eyebrow>
        <SplitHeadline as="h1" trigger="load" text="Component" accent="kit." className="text-d1 mt-5" />
        <p className="text-lead mt-5 max-w-[640px]">
          Every shared UI component and variant from DESIGN.md section 4, with the motion from MOTION.md. Not linked from the site.
        </p>
      </header>

      <Section title="Button">
        {sizes.map((size) => (
          <Row key={size} label={size}>
            {lightVariants.map((v) => (
              <Button key={v} variant={v} size={size}>
                {v}
              </Button>
            ))}
            {lightVariants.map((v) => (
              <Button key={`${v}-arrow`} variant={v} size={size} arrow>
                {v} + arrow
              </Button>
            ))}
          </Row>
        ))}
        <Row label="as link">
          <Button href="/contact?type=Selling" arrow>
            Book an appraisal
          </Button>
          <Button href="/buy" variant="line">
            Link, line variant
          </Button>
          <Button disabled>Disabled</Button>
        </Row>
      </Section>

      <Section title="Button on forest" dark>
        {sizes.map((size) => (
          <div key={size} className="mb-6 flex flex-wrap items-center gap-4">
            <Button variant="white" size={size} arrow>
              Free appraisal
            </Button>
            <Button variant="white" size={size}>
              white
            </Button>
            <Button variant="ghost-white" size={size}>
              Find an agent
            </Button>
            <Button variant="ghost-white" size={size} arrow>
              ghost-white + arrow
            </Button>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-6">
          <Eyebrow onDark>Eyebrow on dark</Eyebrow>
          <TextLink href="/projects" onDark arrow>
            Explore the project
          </TextLink>
          <IconButton label="Previous" variant="ghost-white">
            <ChevronLeft strokeWidth={1.6} />
          </IconButton>
          <IconButton label="Next" variant="ghost-white">
            <ChevronRight strokeWidth={1.6} />
          </IconButton>
        </div>
      </Section>

      <Section title="IconButton and TextLink">
        <Row label="icon">
          <IconButton label="Previous">
            <ChevronLeft strokeWidth={1.6} />
          </IconButton>
          <IconButton label="Next">
            <ChevronRight strokeWidth={1.6} />
          </IconButton>
          <IconButton label="Saved homes" href="/buy">
            <Heart strokeWidth={1.6} />
          </IconButton>
          <IconButton label="Call" variant="dark">
            <Phone strokeWidth={1.6} />
          </IconButton>
          <IconButton label="Email" size="sm">
            <Mail strokeWidth={1.6} />
          </IconButton>
          <IconButton label="Disabled" disabled>
            <X strokeWidth={1.6} />
          </IconButton>
        </Row>
        <Row label="link">
          <TextLink href="/about">Our story</TextLink>
          <TextLink href="/buy" arrow>
            View all 214 homes
          </TextLink>
        </Row>
      </Section>

      <Section title="Chip, Tag, Segmented, Checkbox" sage>
        <Row label="chip">
          {PROPERTY_TYPES.map((t) => (
            <Chip key={t} pressed={types.includes(t)} onClick={() => toggleType(t)}>
              {t}
            </Chip>
          ))}
        </Row>
        <Row label="chip sm">
          {PROPERTY_TYPES.map((t) => (
            <Chip key={t} size="sm" pressed={types.includes(t)} onClick={() => toggleType(t)}>
              {t}
            </Chip>
          ))}
          <Chip size="sm">
            <SlidersHorizontal strokeWidth={1.6} /> Action chip
          </Chip>
        </Row>
        <Row label="tag">
          {tags.map((t) => (
            <Tag key={t} variant={t}>
              {t === "green" ? "For sale" : t === "brass" ? "Coming soon" : t === "dark" ? "Auction Sat 13 Dec" : t}
            </Tag>
          ))}
          <Tag variant="mint">
            3+ bed <X strokeWidth={2} />
          </Tag>
        </Row>
        <Row label="segmented">
          <Segmented label="Search type" options={["Buy", "Rent", "New projects"] as const} value={mode} onChange={setMode} />
          <Segmented label="View" size="sm" options={["Grid", "Map"] as const} value={view} onChange={setView} />
        </Row>
        <Row label="full width">
          <div className="w-[300px]">
            <Segmented
              label="Bedrooms"
              fullWidth
              options={[{ value: 0, label: "Any" }, ...[1, 2, 3, 4, 5].map((n) => ({ value: n, label: `${n}+` }))]}
              value={beds}
              onChange={setBeds}
            />
          </div>
        </Row>
        <Row label="checkbox">
          <div className="grid gap-3">
            {FEATURES.map((f) => (
              <Checkbox key={f} checked={features.includes(f)} onChange={() => toggleFeature(f)}>
                {f}
              </Checkbox>
            ))}
            <Checkbox checked={false} onChange={() => undefined} disabled>
              Disabled
            </Checkbox>
          </div>
        </Row>
      </Section>

      <Section title="Field, Input, Textarea (react-hook-form + zod)">
        <div className="grid gap-12 md:grid-cols-2">
          <DemoForm />
          <div className="grid content-start gap-5">
            <Field label="Location">
              <Input placeholder="Search by suburb, postcode or school zone" icon={<MapPin strokeWidth={1.6} />} />
            </Field>
            <Field label="With search icon" optional>
              <Input placeholder="Search by name or suburb" icon={<Search strokeWidth={1.6} />} />
            </Field>
            <Field label="Error state" error="Please enter a valid phone number.">
              <Input defaultValue="0400 12" />
            </Field>
            <Field label="Disabled">
              <Input disabled defaultValue="Not editable" />
            </Field>
          </div>
        </div>
      </Section>

      <Section title="Photo" sage>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {tones.map((t) => (
            <Photo key={t} tone={t} caption={`Tone ${t}`} className="aspect-[4/3] rounded-card" />
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div>
            <p className="mb-3 text-[14px] text-ink-2">Reveal on view (clip from top)</p>
            <Photo key={`r${replay}`} tone="olive" caption="Rear garden" reveal className="aspect-[4/3] rounded-hero" />
          </div>
          <div>
            <p className="mb-3 text-[14px] text-ink-2">Hover zoom, overlays, heart</p>
            <Photo tone="sage" caption="Garden facade" zoom className="aspect-[4/3] rounded-card">
              <div className="absolute top-3.5 left-3.5 flex gap-2">
                <Tag variant="green">For sale</Tag>
                <Tag>New</Tag>
              </div>
              <FavButton slug="14-wattle-crescent-mosman" label="14 Wattle Crescent" className="absolute top-3.5 right-3.5" />
            </Photo>
          </div>
          <div>
            <p className="mb-3 text-[14px] text-ink-2">Dark tone, caption top-right</p>
            <Photo tone="deep" caption="Balmoral at dusk" captionPlacement="top-right" zoom className="aspect-[4/3] rounded-card" />
          </div>
        </div>
        <div className="mt-6">
          <Button variant="line" size="sm" onClick={() => setReplay((n) => n + 1)}>
            Replay reveals
          </Button>
        </div>
      </Section>

      <Section title="FavButton and Stars">
        <Row label="overlay">
          <div className="rounded-card bg-tone-stone p-4">
            <FavButton slug="3-bay-road-brighton" label="3 Bay Road" />
          </div>
          <div className="rounded-card bg-tone-dusk p-4">
            <FavButton slug="2-15-the-esplanade-manly" label="2/15 The Esplanade" />
          </div>
        </Row>
        <Row label="line">
          <FavButton slug="14-wattle-crescent-mosman" label="14 Wattle Crescent" variant="line" />
          <span className="text-[14px] text-ink-2">
            Saved homes: <strong className="num text-green">{count}</strong> (shared across components and tabs)
          </span>
          <Button variant="line" size="xs" onClick={clear}>
            Clear saved
          </Button>
        </Row>
        <Row label="stars">
          <Stars />
          <Stars rating={4} />
        </Row>
      </Section>

      <Section title="Eyebrow, SplitHeadline, Reveal" sage>
        <div key={`h${replay}`}>
          <Eyebrow>Explore by suburb</Eyebrow>
          <SplitHeadline text="Homes worth staying" accent="for." className="text-d2 mt-5" />
          <SplitHeadline
            text="We sell homes the way we’d want our own sold."
            tail="Patiently, honestly, and for the right price."
            className="text-d3 mt-8 max-w-[900px]"
          />
          <Reveal className="mt-8 max-w-[640px]">
            <p className="text-lead">This paragraph rises 28px and fades in once a quarter of it is in view.</p>
          </Reveal>
          <Reveal stagger={0.08} className="mt-10 grid gap-5 md:grid-cols-3">
            {["First", "Second", "Third"].map((n) => (
              <RevealItem key={n} className="rounded-card bg-white p-8">
                <p className="text-h4 font-display">{n} card</p>
                <p className="mt-2 text-ink-2">Staggered by 80ms.</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section title="Counter">
        <div key={`c${replay}`} className="grid gap-8 border-y border-line py-10 md:grid-cols-4">
          {homeStats.map((s) => (
            <div key={s.label}>
              <Counter
                value={s.value}
                prefix={s.prefix}
                suffix={s.suffix}
                decimals={s.decimals}
                className="text-[52px] leading-none font-medium text-forest"
              />
              <p className="mt-3 text-[14px] text-ink-2">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="border-y border-line py-10">
        <Marquee>
          {marqueeSuburbs.map((s) => (
            <span key={s} className="flex items-center gap-14 font-display text-[44px] font-medium tracking-[-0.03em] text-ink">
              {s}
              <span aria-hidden className="size-2 rounded-full bg-leaf" />
            </span>
          ))}
        </Marquee>
      </section>
      <div className="h-24" />
    </main>
  );
}
