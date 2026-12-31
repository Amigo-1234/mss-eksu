"use client";
import Link from "next/link";
import { useState } from "react";
import { HeartHandshake, Plus, X } from "lucide-react";
import { Dialog as D } from "radix-ui";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { LazyMotion } from "motion/react";
import { primaryNav } from "@/config/navigation";
import { contact } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const features = () => import("@/lib/motion-features").then((r) => r.default);
const ease = [0.22, 1, 0.36, 1] as const;

export function MobileNavigation({ open, onOpenChange: setOpen }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [section, setSection] = useState<string | null>(null);
  const close = () => setOpen(false);

  return (
    <LazyMotion features={features} strict>
      <D.Root open={open} onOpenChange={setOpen}>
        <AnimatePresence>
          {open && (
            <D.Portal forceMount>
              <D.Content forceMount asChild aria-describedby={undefined}>
                <m.div
                  className="fixed inset-0 z-[60] flex h-dvh flex-col overflow-hidden bg-emerald text-ivory outline-none lg:hidden"
                  initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
                  transition={{ duration: 0.55, ease }}
                >
                  <D.Title className="sr-only">Menu</D.Title>
                  <div aria-hidden className="khatam absolute inset-x-0 bottom-0 h-1/2 text-gold/10" style={{ maskImage: "url(/patterns/khatam.svg), linear-gradient(to top, #000, transparent)", maskSize: "72px, 100% 100%", maskComposite: "intersect" }} />
                  <div className="flex h-[4.5rem] shrink-0 items-center justify-between bg-white px-5">
                    <Logo className="h-10" />
                    <D.Close aria-label="Close menu" className="-mr-2.5 grid size-12 place-items-center text-emerald"><X aria-hidden className="size-6" /></D.Close>
                  </div>
                  <nav aria-label="Mobile" className="relative flex-1 overflow-y-auto overscroll-contain px-5 py-4">
                    <ul>
                      {primaryNav.filter((s) => s.children).map((s, i) => {
                        const expanded = section === s.label;
                        const row = "display flex min-h-[3.5rem] w-full items-center justify-between py-2 text-left text-[1.7rem] leading-none";
                        return (
                          <m.li key={s.label} className="border-b border-ivory/15" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.045, duration: 0.5, ease }}>
                            {s.children ? (
                              <>
                                <button type="button" className={row} aria-expanded={expanded} aria-controls={`nav-${i}`} onClick={() => setSection(expanded ? null : s.label)}>
                                  {s.label}
                                  <Plus aria-hidden className={cn("size-5 text-gold transition-transform duration-400 ease-out-soft", expanded && "rotate-[135deg]")} />
                                </button>
                                <AnimatePresence initial={false}>
                                  {expanded && (
                                    <m.ul id={`nav-${i}`} className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
                                      {s.children.map((c) => (
                                        <li key={c.label}>
                                          <Link href={c.href} onClick={close} className="flex min-h-12 items-center gap-3 pl-1 text-[1.05rem] text-ivory/90 last:mb-1">
                                            <span aria-hidden className="h-px w-4 bg-gold" />{c.label}
                                          </Link>
                                        </li>
                                      ))}
                                      <li aria-hidden className="h-3" />
                                    </m.ul>
                                  )}
                                </AnimatePresence>
                              </>
                            ) : (
                              <Link href={s.href} onClick={close} className={row}>{s.label}</Link>
                            )}
                          </m.li>
                        );
                      })}
                    </ul>
                  </nav>
                  <div className="relative grid shrink-0 grid-cols-2 gap-3 border-t border-ivory/15 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
                    <Button asChild variant="gold"><Link href="/donate" onClick={close}><HeartHandshake aria-hidden />Support us</Link></Button>
                    <Button asChild variant="outline"><a href={contact.whatsapp.href}><WhatsAppIcon />WhatsApp</a></Button>
                  </div>
                </m.div>
              </D.Content>
            </D.Portal>
          )}
        </AnimatePresence>
      </D.Root>
    </LazyMotion>
  );
}
