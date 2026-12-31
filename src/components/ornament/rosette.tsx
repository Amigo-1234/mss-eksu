import { cn } from "@/lib/utils";

const C = 200;
const pt = (r: number, a: number) => `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;

/** {16/k} star polygon as one or more closed strands. */
function strands(n: number, k: number, r: number) {
  const seen = new Set<number>();
  const paths: string[] = [];
  for (let s = 0; s < n; s++) {
    if (seen.has(s)) continue;
    const pts: string[] = [];
    let i = s;
    do {
      seen.add(i);
      pts.push(pt(r, (i / n) * Math.PI * 2 - Math.PI / 2));
      i = (i + k) % n;
    } while (i !== s);
    paths.push(`M${pts.join("L")}Z`);
  }
  return paths;
}
const petals = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
  const w = Math.PI / 16;
  return `M${pt(150, a - w)}Q${pt(168, a - w * 0.7)} ${pt(190, a)}Q${pt(168, a + w * 0.7)} ${pt(150, a + w)}`;
});
const lines = [...strands(16, 7, 150), ...strands(16, 5, 150), ...strands(16, 3, 82), ...petals];

/** Sixteen-fold rosette. Lines draw themselves in as the section scrolls into view. */
export function Rosette({ className, animate = true }: { className?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={cn("pointer-events-none", className)} fill="none" stroke="currentColor" strokeWidth="0.8">
      <circle cx={C} cy={C} r="150" />
      <circle cx={C} cy={C} r="82" />
      <circle cx={C} cy={C} r="30" />
      {lines.map((d, i) => <path key={i} d={d} pathLength={1} className={animate ? "draw-in" : undefined} />)}
    </svg>
  );
}
