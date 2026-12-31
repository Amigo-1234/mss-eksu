import { cn } from "@/lib/utils";
export function SectionHeading({ id, title, lead, className }: { id?: string; title: string; lead?: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 id={id} className="display max-w-[18ch] text-title">{title}</h2>
      {lead && <p className={cn("mt-5 max-w-[56ch] text-lg leading-relaxed opacity-80")}>{lead}</p>}
    </div>
  );
}
