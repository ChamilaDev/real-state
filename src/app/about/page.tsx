import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Laurel & Vale has sold homes in Sydney and Melbourne since 1999, with the same two founders at the desk.",
};

export default function Page() {
  return (
    <main className="wrap py-[120px]">
      <p className="eyebrow">About</p>
      <h1 className="text-d1 mt-6">An independent agency, still run by its founders.</h1>
      <p className="text-lead mt-6 max-w-[620px]">Laurel &amp; Vale has sold homes in Sydney and Melbourne since 1999, with the same two founders at the desk.</p>
    </main>
  );
}
