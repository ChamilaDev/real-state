import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "New projects",
  description: "Boutique developments we’ve checked before we list them, selling off the plan in Sydney and Melbourne.",
};

export default function Page() {
  return (
    <main className="wrap py-[120px]">
      <p className="eyebrow">New projects</p>
      <h1 className="text-d1 mt-6">Buy before it’s built.</h1>
      <p className="text-lead mt-6 max-w-[620px]">Boutique developments we’ve checked before we list them, selling off the plan in Sydney and Melbourne.</p>
    </main>
  );
}
