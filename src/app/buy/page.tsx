import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Homes for sale",
  description: "Houses, apartments, townhouses and terraces for sale across Sydney and Melbourne.",
};

export default function Page() {
  return (
    <main className="wrap py-[120px]">
      <p className="eyebrow">Buy</p>
      <h1 className="text-d1 mt-6">Homes for sale</h1>
      <p className="text-lead mt-6 max-w-[620px]">Houses, apartments, townhouses and terraces for sale across Sydney and Melbourne.</p>
    </main>
  );
}
