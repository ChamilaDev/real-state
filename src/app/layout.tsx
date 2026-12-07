import type { Metadata } from "next";
import { Figtree, Poppins } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Nav } from "@/components/layout/Nav";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { site } from "@/content/site-content";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} · Homes in Sydney and Melbourne`,
    template: `%s · ${site.name}`,
  },
  description:
    "An independent real estate agency in Sydney and Melbourne. Homes for sale and rent, new projects and honest appraisals since 1999.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={`${poppins.variable} ${figtree.variable}`}>
      <body className="bg-white text-ink">
        <MotionProvider>
          <SmoothScroll>
            <a
              href="#content"
              className="fixed top-3 left-3 z-[70] -translate-y-24 rounded-full bg-forest px-5 py-3 font-display text-[14px] font-medium text-white focus-visible:translate-y-0"
            >
              Skip to content
            </a>
            <Nav />
            {children}
            <Footer />
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
