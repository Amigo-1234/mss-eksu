import Link from "next/link";
export function ResourceCard({ href, title, meta, body }: { href: string; title: string; meta: string; body: string }) {
  return (
    <Link href={href} className="group flex items-baseline justify-between gap-8 border-b border-line py-7">
      <span><span className="display block text-[1.9rem] leading-tight transition-colors group-hover:text-forest">{title}</span><span className="mt-1.5 block max-w-[40ch] text-muted">{body}</span></span>
      <span className="shrink-0 text-sm text-muted">{meta}</span>
    </Link>
  );
}
