import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** A real select: opens the phone's own picker and costs no JavaScript. */
export function NativeSelect({ label, className, children, ...props }: React.ComponentProps<"select"> & { label: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="text-sm font-semibold">{label}</span>
      <span className="relative mt-1.5 block">
        <select {...props} className="min-h-12 w-full appearance-none rounded-[3px] border border-ink/50 bg-white pl-4 pr-10 text-base">{children}</select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
      </span>
    </label>
  );
}
