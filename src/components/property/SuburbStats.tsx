import { TextLink } from "@/components/ui/TextLink";

type SuburbStatsProps = { suburb: string; stats: [string, string][] };

/** Sage card: the suburb's 12-month numbers and a link to the market report. */
export function SuburbStats({ suburb, stats }: SuburbStatsProps) {
  return (
    <section aria-labelledby="suburb-stats" className="rounded-[24px] bg-sage p-6">
      <h2 id="suburb-stats" className="font-sans text-[12.5px] font-semibold tracking-[0.12em] text-ink-3 uppercase">
        {suburb} · 12 months
      </h2>
      <dl className="mt-4 grid grid-cols-2 gap-[18px]">
        {stats.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-[12.5px] text-ink-3">{label}</dt>
            <dd className="num text-[24px] text-forest">{value}</dd>
          </div>
        ))}
      </dl>
      <TextLink href="/journal" arrow className="mt-[18px] text-[14px]">
        {suburb} market report
      </TextLink>
    </section>
  );
}
