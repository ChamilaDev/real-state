import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our agents",
  description: "Meet the Laurel & Vale agents who sell, lease and manage homes in your suburb.",
};

export default function Page() {
  return (
    <main className="wrap py-[120px]">
      <p className="eyebrow">Agents</p>
      <h1 className="text-d1 mt-6">People who know your street.</h1>
      <p className="text-lead mt-6 max-w-[620px]">Meet the Laurel &amp; Vale agents who sell, lease and manage homes in your suburb.</p>
    </main>
  );
}
