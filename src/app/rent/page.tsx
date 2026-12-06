import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Homes for rent",
  description: "Homes for rent across Sydney and Melbourne, with inspections every Saturday.",
};

export default function Page() {
  return (
    <main className="wrap py-[120px]">
      <p className="eyebrow">Rent</p>
      <h1 className="text-d1 mt-6">Homes for rent</h1>
      <p className="text-lead mt-6 max-w-[620px]">Homes for rent across Sydney and Melbourne, with inspections every Saturday.</p>
    </main>
  );
}
