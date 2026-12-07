import { Mail, MessageSquare, Phone, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactFormFromParams } from "@/components/contact/ContactFormFromParams";
import { FaqAccordion } from "@/components/contact/FaqAccordion";
import { OfficeMaps } from "@/components/contact/OfficeMaps";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { contactPage } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Contact us",
  description: contactPage.lead,
  alternates: { canonical: "/contact" },
};

const rowIcons: Record<string, LucideIcon> = { phone: Phone, mail: Mail, chat: MessageSquare };

export default function ContactPage() {
  return (
    <main>
      <section className="pt-14 pb-24 lg:pt-[72px] lg:pb-[110px]">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-[72px]">
          <div className="flex flex-col gap-7">
            <Eyebrow animate>{contactPage.eyebrow}</Eyebrow>
            <SplitHeadline as="h1" trigger="load" text={contactPage.title} accent={contactPage.accent} className="text-d1" />
            <Reveal trigger="load" delay={0.3}>
              <p className="text-lead">{contactPage.lead}</p>
              <ul className="mt-6">
                {contactPage.rows.map(({ icon, title, meta, href }) => {
                  const Icon = rowIcons[icon];
                  const content = (
                    <>
                      <span className="inline-flex size-[38px] flex-none items-center justify-center rounded-xl bg-sage text-green transition-colors duration-250 group-hover:bg-mint">
                        <Icon aria-hidden className="size-[18px]" strokeWidth={1.6} />
                      </span>
                      <span>
                        <span className="block font-medium">{title}</span>
                        <span className="block text-[12.5px] text-ink-3">{meta}</span>
                      </span>
                    </>
                  );
                  const classes = "group flex items-center gap-3 border-b border-line py-3.5 hover:text-green";
                  return (
                    <li key={title} className="last:[&>*]:border-b-0">
                      {href.startsWith("/") ? (
                        <Link href={href} className={classes}>
                          {content}
                        </Link>
                      ) : (
                        <a href={href} className={classes}>
                          {content}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
          <Reveal trigger="load" delay={0.3}>
            <Suspense fallback={<ContactForm />}>
              <ContactFormFromParams />
            </Suspense>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="visit-us" className="bg-sage py-24 lg:py-[100px]">
        <div className="wrap">
          <Reveal>
            <h2 id="visit-us" className="eyebrow">
              {contactPage.visitEyebrow}
            </h2>
          </Reveal>
          <OfficeMaps />
        </div>
      </section>

      <section aria-labelledby="faq" className="py-24 lg:pt-[110px] lg:pb-[120px]">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-[72px]">
          <SectionHeading id="faq" eyebrow={contactPage.faqEyebrow} title={contactPage.faqTitle} className="self-start" />
          <Reveal delay={0.1}>
            <FaqAccordion />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
