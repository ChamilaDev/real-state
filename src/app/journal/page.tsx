import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal",
  description: "Clearance rates, suburb reports and practical advice for buying, selling and renting.",
};

export default function Page() {
  return (
    <main className="wrap py-[120px]">
      <p className="eyebrow">Journal</p>
      <h1 className="text-d1 mt-6">Market notes.</h1>
      <p className="text-lead mt-6 max-w-[620px]">Clearance rates, suburb reports and practical advice for buying, selling and renting.</p>
    </main>
  );
}
