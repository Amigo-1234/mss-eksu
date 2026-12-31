import { cn } from "@/lib/utils";

const tones = {
  ivory: { root: "bg-ivory text-ink", pattern: "text-forest/[0.09]" },
  sage: { root: "bg-sage text-ink", pattern: "text-forest/[0.14]" },
  emerald: { root: "bg-emerald text-ivory", pattern: "text-gold/[0.13]" },
  laterite: { root: "bg-laterite text-ivory", pattern: "text-white/[0.12]" },
};

/** Opening of every inner page. The pattern sits to one side, never behind text. */
export function PageHero({ title, lead, tone = "ivory", aside, children, className }: {
  title: React.ReactNode; lead?: React.ReactNode; tone?: keyof typeof tones; aside?: React.ReactNode; children?: React.ReactNode; className?: string;
}) {
  const t = tones[tone];
  return (
    <section className={cn("relative isolate overflow-clip", t.root, className)}>
      <div aria-hidden className={cn("khatam absolute inset-y-0 right-0 -z-10 w-[62%]", t.pattern)} style={{ maskImage: "url(/patterns/khatam.svg), linear-gradient(to right, transparent, #000 85%)", maskSize: "72px, 100% 100%", maskComposite: "intersect" }} />
      <div className={cn("shell pb-14 pt-14 md:pb-20 md:pt-20 lg:pt-24", aside ? "grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20" : "")}>
        <div>
          <h1 className="display text-title rise max-w-[15ch]">{title}</h1>
          {lead && <p className="rise mt-6 max-w-[52ch] text-lg leading-relaxed opacity-85" style={{ "--d": "90ms" } as React.CSSProperties}>{lead}</p>}
          {children && <div className="rise mt-8" style={{ "--d": "170ms" } as React.CSSProperties}>{children}</div>}
        </div>
        {aside && <div className="rise" style={{ "--d": "240ms" } as React.CSSProperties}>{aside}</div>}
      </div>
    </section>
  );
}
