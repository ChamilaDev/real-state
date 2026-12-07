"use client";

import { DollarSign } from "lucide-react";
import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Segmented } from "@/components/ui/Segmented";
import { Tag } from "@/components/ui/Tag";
import { propertyPage, type propertyDetail } from "@/content/site-content";
import { monthlyRepayment } from "@/lib/listing-filters";
import { easeOutExpo } from "@/lib/motion";

const money = (v: number) => `$${Math.round(v).toLocaleString("en-AU")}`;

type RepaymentCalculatorProps = { price: number; settings: typeof propertyDetail.repayment };

/** Deposit and term toggles → loan, deposit, interest and the monthly figure, which counts to each new value. */
export function RepaymentCalculator({ price, settings }: RepaymentCalculatorProps) {
  const [deposit, setDeposit] = useState(settings.defaultDeposit);
  const [term, setTerm] = useState(settings.defaultTerm);
  const result = monthlyRepayment(price, deposit, term, settings.rate);
  const loanPct = 100 - deposit;

  return (
    <Reveal className="rounded-panel border border-line bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-h4 text-[22px]">Repayment estimate</h3>
          <p className="mt-1 text-[14px] text-ink-3">
            Principal and interest at {settings.rate}% p.a. variable, comparison rate {settings.comparison}%.
          </p>
        </div>
        <Tag variant="mint">
          <DollarSign aria-hidden className="size-3.5" strokeWidth={1.6} />
          {propertyPage.preApproval}
        </Tag>
      </div>

      <div className="mt-7 grid items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-[22px]">
          <div className="flex flex-col gap-2.5">
            <p className="text-[13px] font-semibold">Deposit</p>
            <Segmented
              options={settings.depositOptions.map((d) => ({ value: d, label: `${d}%` }))}
              value={deposit}
              onChange={setDeposit}
              label="Deposit"
              fullWidth
            />
          </div>
          <div className="flex flex-col gap-2.5">
            <p className="text-[13px] font-semibold">Loan term</p>
            <Segmented
              options={settings.termOptions.map((t) => ({ value: t, label: `${t} yrs` }))}
              value={term}
              onChange={setTerm}
              label="Loan term"
              fullWidth
            />
          </div>
          <dl className="flex flex-col gap-[22px] text-[14px]">
            {[
              ["Loan amount", result.loan],
              ["Deposit", result.deposit],
              ["Total interest", result.totalInterest],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-ink-2">{label}</dt>
                <dd className="num font-medium">{money(Number(value))}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-3.5 rounded-card bg-forest p-7 text-white">
          <p className="text-[12.5px] font-semibold tracking-[0.12em] text-mint-dark uppercase">Estimated monthly repayment</p>
          <AnimatedMoney value={result.monthly} className="num text-[40px] leading-none sm:text-[44px]" />
          <div className="relative mt-2 h-2.5 overflow-hidden rounded-full bg-white/25" aria-hidden>
            <motion.div
              className="absolute inset-0 origin-left rounded-full bg-mint-dark"
              initial={false}
              animate={{ scaleX: loanPct / 100 }}
              transition={{ duration: 0.5, ease: easeOutExpo }}
            />
          </div>
          <div className="flex justify-between text-[12.5px] text-night-2">
            <span>Loan {loanPct}%</span>
            <span>Deposit {deposit}%</span>
          </div>
          <Button href="/contact?type=Buying" variant="white" size="sm" className="mt-1.5">
            {propertyPage.financeCta}
          </Button>
        </div>
      </div>
      <p className="mt-[18px] text-[12.5px] text-ink-3">{propertyPage.repaymentNote}</p>
    </Reveal>
  );
}

/** Dollar figure that counts from its previous value to the new one over 500ms. */
function AnimatedMoney({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  // The figure on screen right now, so a change mid-count continues from where it is.
  const shown = useRef(value);
  const reduce = useReducedMotion();
  // React renders only the first value; later values are written by the effect, so React never resets the text mid-count.
  const [initial] = useState(() => money(value));

  useEffect(() => {
    const node = ref.current;
    const from = shown.current;
    if (!node || from === value) return;
    const write = (v: number) => {
      shown.current = v;
      node.textContent = money(v);
    };
    if (reduce) {
      write(value);
      return;
    }
    const controls = animate(from, value, { duration: 0.5, ease: easeOutExpo, onUpdate: write });
    return () => controls.stop();
  }, [value, reduce]);

  return (
    <p className={className}>
      <span ref={ref} aria-hidden>
        {initial}
      </span>
      {/* Screen readers hear only the final figure, not every frame of the count. */}
      <span className="sr-only" aria-live="polite">
        {money(value)} per month
      </span>
    </p>
  );
}
