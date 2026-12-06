import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book an appraisal, ask about a home or talk to our leasing team. We reply within two working hours.",
};

export default function Page() {
  return (
    <main className="wrap py-[120px]">
      <p className="eyebrow">Contact</p>
      <h1 className="text-d1 mt-6">Let’s talk.</h1>
      <p className="text-lead mt-6 max-w-[620px]">Book an appraisal, ask about a home or talk to our leasing team. We reply within two working hours.</p>
    </main>
  );
}
