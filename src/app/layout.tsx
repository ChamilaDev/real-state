import type { Metadata } from "next";
import { Figtree, Poppins } from "next/font/google";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { site } from "@/content/site-content";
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
          <SmoothScroll>{children}</SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
