import { cn } from "@/lib/utils";

/** Fine gold rule with a small eight-point star at its centre. */
export function StarRule({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-4 text-gold", className)}>
      <span className="h-px flex-1 bg-current opacity-50" />
      <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="4" y="4" width="12" height="12" /><rect x="4" y="4" width="12" height="12" transform="rotate(45 10 10)" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-50" />
    </div>
  );
}
