import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { site } from "@/content/site-content";
import { telHref } from "@/lib/utils";
import { NewsletterForm } from "./NewsletterForm";

const explore = [
  { label: "Homes for sale", href: "/buy" },
  { label: "Homes for rent", href: "/rent" },
  { label: "New projects", href: "/projects" },
  { label: "Our agents", href: "/agents" },
  { label: "Market journal", href: "/journal" },
  { label: "Careers", href: "/agents#careers" },
];

const socialUrls: Record<string, string> = {
  Instagram: "https://www.instagram.com/",
  LinkedIn: "https://www.linkedin.com/",
};

const colHeading = "text-[12.5px] font-semibold tracking-[0.12em] text-white uppercase";
const footerLink = "text-[14px] text-night-2 transition-colors duration-200 hover:text-white";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-forest pt-20 text-night-1 lg:pt-24">
      <div className="wrap">
        {/* CTA row */}
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-white/12 pb-16 lg:pb-[72px]">
          <div className="max-w-[640px]">
            <Eyebrow onDark>Thinking of selling?</Eyebrow>
            <SplitHeadline
              as="h2"
              text="Find out what your home is worth, from people who sell on your street."
              className="text-d2 mt-[18px] text-white"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={site.cta.href} variant="white" arrow>
              Free appraisal
            </Button>
            <Button href="/agents" variant="ghost-white">
              Find an agent
            </Button>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-16">
          <div className="flex flex-col gap-[18px] md:col-span-2 lg:col-span-1 lg:pr-6">
            <p className="text-h4 font-display font-medium text-white">Get new listings before the weekend.</p>
            <p className="max-w-[420px] text-[14px] leading-[1.5] text-night-2">
              One email on Thursdays with homes coming to market in your suburbs. No spam, unsubscribe any time.
            </p>
            <div className="max-w-[420px]">
              <NewsletterForm />
            </div>
          </div>

          {site.offices.map((office) => (
            <address key={office.city} className="flex flex-col gap-3 not-italic">
              <p className={colHeading}>{office.city}</p>
              <p className="text-[14px] leading-[1.5] text-night-2">
                {office.lines[0]}
                <br />
                {office.lines[1]}
              </p>
              <a href={telHref(office.phone)} className="text-[14px] text-white transition-colors hover:text-mint-dark">
                {office.phone}
              </a>
              <p className="text-[12.5px] text-night-3">{office.hours}</p>
            </address>
          ))}

          <nav aria-label="Footer" className="flex flex-col gap-2.5">
            <p className={colHeading}>Explore</p>
            {explore.map((link) => (
              <Link key={link.label} href={link.href} className={footerLink}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Wordmark bleeding off the bottom */}
      <div className="wrap" aria-hidden>
        <p className="-mb-[0.09em] font-display text-[clamp(80px,13.4vw,196px)] leading-[0.8] font-medium tracking-[-0.055em] whitespace-nowrap text-forest-2">
          Laurel &amp; Vale
        </p>
      </div>

      {/* Legal bar */}
      <div className="relative bg-forest-3">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-[22px]">
          <p className="text-[12.5px] leading-[1.45] text-night-3">
            © {new Date().getFullYear()} {site.legal}
          </p>
          <ul className="flex flex-wrap gap-[22px] text-[12.5px] text-night-3">
            <li>
              <Link href="/privacy" prefetch={false} className="transition-colors hover:text-white">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" prefetch={false} className="transition-colors hover:text-white">
                Terms
              </Link>
            </li>
            {site.socials.map((s) => (
              <li key={s}>
                <a href={socialUrls[s]} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
