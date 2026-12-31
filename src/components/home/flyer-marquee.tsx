"use client";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import type { Flyer } from "@/data/flyers";

const QUERY = "(prefers-reduced-motion: reduce)";
const watchMotion = (cb: () => void) => {
  const m = matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** A slow, endless strip of flyers. It rests under the pointer, on focus and off screen, and can be dragged. */
export function FlyerMarquee({ flyers }: { flyers: Flyer[] }) {
  const reduced = useSyncExternalStore(watchMotion, () => matchMedia(QUERY).matches, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  const root = useRef<HTMLDivElement>(null);
  const [plugins] = useState(() => [AutoScroll({ speed: 0.7, startDelay: 0, playOnInit: false, stopOnFocusIn: false })]);
  const [viewport, embla] = useEmblaCarousel({ loop: true, dragFree: true, align: "start" }, plugins);

  useEffect(() => {
    const el = root.current;
    if (!embla || !el) return;
    let hover = false, focus = false, visible = false, dragging = false;
    const sync = () => {
      const auto = embla.plugins().autoScroll;
      if (playing && visible && !hover && !focus && !dragging) auto?.play();
      else auto?.stop();
    };
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") { hover = true; sync(); } };
    const leave = () => { hover = false; sync(); };
    const focusIn = (e: FocusEvent) => { focus = (e.target as Element).matches(":focus-visible"); sync(); };
    const focusOut = () => { focus = false; sync(); };
    const down = () => { dragging = true; sync(); };
    const settle = () => { dragging = false; sync(); };
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    seen.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", focusIn);
    el.addEventListener("focusout", focusOut);
    embla.on("pointerDown", down).on("settle", settle).on("reInit", sync);
    sync();
    return () => {
      seen.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", focusIn);
      el.removeEventListener("focusout", focusOut);
      embla.off("pointerDown", down).off("settle", settle).off("reInit", sync);
    };
  }, [embla, playing]);

  return (
    <section aria-labelledby="notices-title" className="overflow-hidden bg-white pb-10 pt-10 lg:pb-20 lg:pt-28">
      <div className="shell mb-5 flex items-center justify-between gap-6 lg:mb-9">
        <h2 id="notices-title" className="display text-heading text-emerald">From the noticeboard</h2>
        <button type="button" onClick={() => setChoice(!playing)} aria-label={playing ? "Pause the moving flyers" : "Play the moving flyers"}
          className="grid size-12 shrink-0 place-items-center rounded-full border border-emerald/30 text-emerald transition-colors duration-300 hover:border-emerald hover:bg-emerald hover:text-white">
          {playing ? <Pause aria-hidden className="size-[1.1rem]" /> : <Play aria-hidden className="size-[1.1rem] translate-x-px" />}
        </button>
      </div>
      <div ref={root}>
        <div ref={viewport} className="cursor-grab active:cursor-grabbing">
          <ul className="flex touch-pan-y">
            {flyers.map((f) => (
              <li key={f.id} className="shrink-0 pl-4 lg:pl-6">
                <Link href={f.href} draggable={false} className="group block w-min">
                  <span className="block h-[16rem] w-max overflow-hidden rounded-xl bg-stone lg:h-[24rem]">
                    <Image src={f.src} alt={f.alt} width={f.width} height={f.height} draggable={false} sizes="(min-width:1024px) 480px, 380px"
                      className="h-full w-auto max-w-none transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]" />
                  </span>
                  <span className="mt-4 block font-semibold leading-snug transition-colors group-hover:text-forest">{f.title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{f.detail}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
