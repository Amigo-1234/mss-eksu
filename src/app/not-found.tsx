import type { Metadata } from "next";
import Link from "next/link";
import { ArchOutline } from "@/components/ornament/arch";
import { Button } from "@/components/ui/button";
export const metadata: Metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <section className="relative isolate overflow-clip bg-emerald text-ivory">
      <div className="shell flex min-h-[38rem] flex-col items-center justify-end pt-28 text-center">
        <div className="relative flex w-full max-w-[30rem] flex-col items-center px-10 pb-16 pt-44 text-gold">
          {[0, 5, 11, 18].map((n, i) => <div key={n} aria-hidden className="absolute inset-0" style={{ inset: `-${n}% -${n * 1.2}% 0`, opacity: 1 - i * 0.24 }}><ArchOutline animate="load" strokeWidth={0.35} /></div>)}
          <h1 className="display text-5xl text-ivory">This door doesn&apos;t lead anywhere</h1>
          <p className="mt-4 text-ivory/80">The page may have moved, or the link may be mistyped.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><Button asChild variant="gold"><Link href="/">Go to the homepage</Link></Button><Button asChild variant="outline" className="text-ivory"><Link href="/contact">Tell us about it</Link></Button></div>
        </div>
      </div>
    </section>
  );
}
