"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Search, UserRound } from "lucide-react";
import { NavigationMenu as N } from "radix-ui";
import { primaryNav } from "@/config/navigation";
import { Button, ButtonSeat } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { openSearch, SearchDialog } from "./search-dialog";

const linkBase = "relative flex min-h-11 items-center gap-1 whitespace-nowrap px-2 text-[0.88rem] xl:px-3.5 xl:text-[0.94rem] font-medium text-ink/85 transition-colors hover:text-forest data-[state=open]:text-forest";
const isActive = (path: string, href: string) => (href === "/" ? path === "/" : !/[#?]/.test(href) && (path === href || path.startsWith(`${href}/`)));

export function SiteHeader() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [raised, setRaised] = useState(false);
  const [menu, setMenu] = useState("");
  const last = useRef(0);

  // Tuck away while reading down; return on the first upward scroll.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        setRaised(y > 12);
        if (Math.abs(y - last.current) > 6) {
          setHidden(y > last.current && y > 320);
          last.current = y;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={cn("sticky top-0 z-40 bg-white transition-[translate,box-shadow] duration-500 ease-out-soft focus-within:translate-y-0", hidden && !menu && "-translate-y-full", raised ? "shadow-[0_1px_0_var(--color-line),0_12px_30px_-24px_rgb(23_37_31/0.4)]" : "shadow-[0_1px_0_var(--color-line)]")}>
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4 lg:h-20 xl:gap-6">
        <Logo preload className="h-10 xl:h-11" />

        <N.Root value={menu} onValueChange={setMenu} delayDuration={80} className="hidden static lg:block" aria-label="Main">
          <N.List className="flex items-center">
            {primaryNav.map((s) => {
              const active = isActive(pathname, s.href) || !!s.children?.some((c) => isActive(pathname, c.href));
              const mark = <span aria-hidden className={cn("absolute inset-x-2 bottom-1 xl:inset-x-3.5 h-0.5 origin-left bg-gold transition-transform duration-500 ease-out-soft", active ? "scale-x-100" : "scale-x-0")} />;
              return (
                <N.Item key={s.label} value={s.label} className={s.href === "/" ? "hidden xl:block" : undefined}>
                  {s.children ? (
                    <>
                      <N.Trigger className={cn(linkBase, "group", active && "text-forest")}>
                        {s.label}
                        <ChevronDown aria-hidden className="size-3.5 opacity-60 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                        {mark}
                      </N.Trigger>
                      <N.Content className="shell grid grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] gap-12 py-9 data-[motion^=from]:animate-[fade-in_.25s] data-[state=open]:animate-[fade-in_.25s]">
                        <div className="relative">
                          <p className="display text-3xl leading-tight text-emerald">{s.label}</p>
                          <p className="mt-3 max-w-[30ch] text-muted">{s.intro}</p>
                        </div>
                        <ul className={cn("grid gap-x-10", s.children.length > 6 ? "grid-cols-3" : "grid-cols-2")}>
                          {s.children.map((c) => (
                            <li key={c.label} className="border-t border-line">
                              <N.Link asChild active={isActive(pathname, c.href)}>
                                <Link href={c.href} onClick={() => setMenu("")} className="group/item flex h-full min-h-[4.25rem] flex-col justify-center py-3">
                                  <span className="font-semibold transition-colors group-hover/item:text-forest">{c.label}</span>
                                  <span className="text-sm text-muted">{c.description}</span>
                                </Link>
                              </N.Link>
                            </li>
                          ))}
                        </ul>
                      </N.Content>
                    </>
                  ) : (
                    <N.Link asChild active={active}>
                      <Link href={s.href} className={cn(linkBase, active && "text-forest")}>{s.label}{mark}</Link>
                    </N.Link>
                  )}
                </N.Item>
              );
            })}
          </N.List>
          <div className="absolute inset-x-0 top-full overflow-hidden">
            <N.Viewport className="relative h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden border-t border-line bg-white shadow-lift transition-[height] duration-300 ease-out-soft data-[state=closed]:animate-[fade-out_.18s_forwards] data-[state=open]:animate-[panel-in_.35s_var(--ease-out-soft)]" />
          </div>
        </N.Root>

        <div className="flex items-center gap-2">
          <button type="button" onClick={openSearch} aria-label="Search" aria-keyshortcuts="/" className="grid size-11 place-items-center rounded-full text-emerald transition-colors hover:bg-sage"><Search aria-hidden className="size-5" /></button>
          <Button asChild size="sm" className="gap-3 whitespace-nowrap py-1 pl-5 pr-1.5 max-xl:pl-1.5 max-lg:hidden"><Link href="/my-mssn"><span className="max-xl:sr-only">My MSSN</span><ButtonSeat className="size-8 bg-gold-light text-emerald-dark"><UserRound /></ButtonSeat></Link></Button>
        </div>
        <SearchDialog />
      </div>
    </header>
  );
}
