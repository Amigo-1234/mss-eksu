import { ArchOutline } from "@/components/ornament/arch";
import { cn } from "@/lib/utils";

/** An open doorway: nothing here yet, but something is expected. */
export function EmptyState({ title, body, children, className, as: Heading = "h3" }: { as?: "h2" | "h3"; title: string; body: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-start gap-7 border-y border-current/15 py-10 sm:flex-row sm:items-center sm:gap-10", className)}>
      <div aria-hidden className="relative h-28 w-[5.6rem] shrink-0 text-gold">
        <ArchOutline />
        <ArchOutline className="inset-[9%] size-[82%] opacity-60" />
        <ArchOutline className="inset-[19%] size-[62%] opacity-35" />
      </div>
      <div>
        <Heading className="display text-2xl">{title}</Heading>
        <p className="mt-2 max-w-[54ch] opacity-80">{body}</p>
        {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  );
}
