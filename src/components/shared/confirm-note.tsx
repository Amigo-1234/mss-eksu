import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** Visible only in private preview: marks details the executives must confirm. */
export function ConfirmNote({ children, className }: { children: React.ReactNode; className?: string }) {
  if (!site.preview) return null;
  return (
    <p className={cn("max-w-[60ch] border-l-2 border-dotted border-current/50 pl-3 text-[0.8125rem] leading-relaxed opacity-80", className)}>
      <strong className="font-semibold">To confirm:</strong> {children}
    </p>
  );
}
