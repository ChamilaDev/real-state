"use client";

import { ChevronDown, CircleAlert } from "lucide-react";
import { createContext, useContext, useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type FieldState = { id: string; describedBy?: string; invalid: boolean };
const FieldContext = createContext<FieldState | null>(null);

type FieldProps = {
  label: ReactNode;
  /** Error message; marks the control aria-invalid and links it with aria-describedby. */
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  /** Control id; generated when omitted. */
  id?: string;
  className?: string;
  children: ReactNode;
};

/** Label + control + hint/error. Input and Textarea inside pick up the id and ARIA wiring. */
export function Field({ label, error, hint, optional, id, className, children }: FieldProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={controlId} className="text-[13px] font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-ink-3"> (optional)</span>}
      </label>
      <FieldContext value={{ id: controlId, describedBy, invalid: Boolean(error) }}>{children}</FieldContext>
      {hint && (
        <p id={hintId} className="text-[12.5px] leading-[1.45] text-ink-3">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-[13px] font-medium text-danger">
          <CircleAlert aria-hidden className="size-3.5 flex-none" strokeWidth={2} />
          {error}
        </p>
      )}
    </div>
  );
}

const controlClasses = (invalid: boolean, className?: string) =>
  cn(
    "w-full rounded-input border bg-white text-[15.5px] text-ink placeholder:text-ink-3",
    "transition-colors duration-200 focus:shadow-halo focus-visible:outline-none",
    "disabled:cursor-not-allowed disabled:bg-sage disabled:text-ink-3",
    invalid ? "border-danger focus:border-danger" : "border-line-2 focus:border-green",
    className,
  );

function useControlProps(id: string | undefined, ariaInvalid: ComponentProps<"input">["aria-invalid"], ariaDescribedBy?: string) {
  const field = useContext(FieldContext);
  const invalid = Boolean(field?.invalid) || ariaInvalid === true || ariaInvalid === "true";
  return {
    invalid,
    props: {
      id: id ?? field?.id,
      "aria-invalid": invalid || undefined,
      "aria-describedby": [field?.describedBy, ariaDescribedBy].filter(Boolean).join(" ") || undefined,
    },
  };
}

type InputProps = ComponentProps<"input"> & {
  /** Leading icon inside the field (e.g. a search or pin icon). */
  icon?: ReactNode;
};

/** 52px input, radius 14; focus = green border + 4px mint halo. Accepts `ref` (works with react-hook-form). */
export function Input({ className, icon, id, "aria-invalid": ariaInvalid, "aria-describedby": ariaDescribedBy, ...rest }: InputProps) {
  const { invalid, props } = useControlProps(id, ariaInvalid, ariaDescribedBy);
  const input = (
    <input {...rest} {...props} className={controlClasses(invalid, cn("h-13", icon ? "pl-12 pr-[18px]" : "px-[18px]", className))} />
  );
  if (!icon) return input;
  return (
    <div className="relative">
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-[18px] -translate-y-1/2 text-ink-3 [&_svg]:size-[18px]">
        {icon}
      </span>
      {input}
    </div>
  );
}

/** Multi-line version of Input. */
export function Textarea({ className, id, rows = 4, "aria-invalid": ariaInvalid, "aria-describedby": ariaDescribedBy, ...rest }: ComponentProps<"textarea">) {
  const { invalid, props } = useControlProps(id, ariaInvalid, ariaDescribedBy);
  return <textarea {...rest} {...props} rows={rows} className={controlClasses(invalid, cn("resize-y px-[18px] py-3.5", className))} />;
}

/** Native select styled as an Input, with a chevron. */
export function Select({ className, id, children, "aria-invalid": ariaInvalid, "aria-describedby": ariaDescribedBy, ...rest }: ComponentProps<"select">) {
  const { invalid, props } = useControlProps(id, ariaInvalid, ariaDescribedBy);
  return (
    <div className="relative">
      <select {...rest} {...props} className={controlClasses(invalid, cn("h-13 cursor-pointer appearance-none pr-11 pl-[18px]", className))}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-2" strokeWidth={1.6} />
    </div>
  );
}
