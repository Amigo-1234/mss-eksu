import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export const fieldClass = "block min-h-12 w-full rounded-xl border border-ink/40 bg-white px-4 py-2.5 text-base transition-colors focus:border-forest";

/** A choice that can be pressed. Used for filters, levels and interests. */
export function Chip({ on, className, ...props }: React.ComponentProps<"button"> & { on: boolean }) {
  return (
    <button type="button" aria-pressed={on} {...props}
      className={cn("inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border px-4 text-[0.94rem] transition-colors", on ? "border-emerald bg-emerald font-semibold text-white" : "border-ink/25 bg-white hover:border-forest hover:bg-sage", className)} />
  );
}

export function SearchField({ label, className, ...props }: React.ComponentProps<"input"> & { label: string }) {
  return (
    <label className={cn("relative block", className)}>
      <span className="sr-only">{label}</span>
      <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
      <input type="search" autoComplete="off" placeholder={label} {...props} className={cn(fieldClass, "rounded-full pl-12")} />
    </label>
  );
}

export function Field({ label, optional, hint, children }: { label: string; optional?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}{optional && <span className="font-normal text-muted"> (optional)</span>}</span>
      {hint && <span className="block text-sm text-muted">{hint}</span>}
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

/** Rows of chips that scroll sideways on a phone and wrap on a larger screen. */
export function ChipRow({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return <div role="group" aria-label={label} className={cn("no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:px-0", className)}>{children}</div>;
}
