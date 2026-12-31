import { cn } from "@/lib/utils";

/**
 * The house arch: a four-centred keel arch, drawn once and reused for photo
 * masks, outlines and the prayer arcade. Drawn in a 100 x 125 box.
 */
export const ARCH = "M0 125V52C0 27 31 19 50 0C69 19 100 27 100 52V125Z";

/** Mounted once in the root layout so any element can be clipped to the arch. */
export function ArchDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="arch" clipPathUnits="objectBoundingBox">
          <path transform="scale(0.01 0.008)" d={ARCH} />
        </clipPath>
      </defs>
    </svg>
  );
}

export function ArchOutline({ className, animate, strokeWidth = 1 }: { className?: string; animate?: "load" | "scroll"; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full overflow-visible", className)}>
      <path d={ARCH} pathLength={1} fill="none" stroke="currentColor" strokeWidth={strokeWidth} vectorEffect={animate ? undefined : "non-scaling-stroke"} className={animate === "load" ? "draw" : animate === "scroll" ? "draw-in" : undefined} />
    </svg>
  );
}

export function ArchMask({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("overflow-hidden", className)} style={{ clipPath: "url(#arch)" }}>{children}</div>;
}
