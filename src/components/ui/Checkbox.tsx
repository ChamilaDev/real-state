"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
};

/** 20px box with label. A real button with role="checkbox" + aria-checked; the check scales in. */
export function Checkbox({ checked, onChange, children, disabled, className }: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "group/cbx flex cursor-pointer items-center gap-2.5 text-left text-[14.5px] text-ink disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "inline-flex size-5 flex-none items-center justify-center rounded-[6px] border-[1.5px] transition-colors duration-200",
          checked ? "border-green bg-green text-white" : "border-line-2 bg-white group-hover/cbx:border-ink",
        )}
      >
        <Check
          className={cn(
            "size-3.5 transition-[opacity,scale] duration-300 ease-out-expo",
            checked ? "scale-100 opacity-100" : "scale-60 opacity-0",
          )}
          strokeWidth={2.4}
        />
      </span>
      {children}
    </button>
  );
}
