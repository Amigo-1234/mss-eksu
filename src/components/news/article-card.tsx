import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/types/content";
import { cn } from "@/lib/utils";
import { ArticleMeta } from "./article-meta";

export function ArticleCard({ article, variant = "row", compact }: { article: Article; variant?: "lead" | "row"; compact?: boolean }) {
  const lead = variant === "lead";
  const img = article.image;
  return (
    <article className={cn("group relative", lead ? "" : "grid gap-5 border-t border-line py-6", !lead && img && "grid-cols-[minmax(0,1fr)_6.5rem] sm:grid-cols-[minmax(0,1fr)_9rem]")}>
      {lead && img && (
        <div className="relative aspect-[16/11] overflow-hidden bg-stone">
          <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover object-top transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.025]" />
        </div>
      )}
      <div className={lead ? "mt-6" : ""}>
        <ArticleMeta article={article} className="text-sm text-muted" />
        <h3 className={cn("display mt-1.5", lead ? "max-w-[20ch] text-[clamp(2rem,1.5rem+1.8vw,3.1rem)] leading-[1.04]" : "text-[1.55rem] leading-[1.12]")}>
          <Link href={`/news/${article.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-forest">{article.title}</Link>
        </h3>
        <p className={cn("mt-2 text-muted", lead ? cn("max-w-[56ch] text-lg", compact && "max-sm:hidden") : "hidden text-[0.95rem] sm:block")}>{article.dek}</p>
      </div>
      {!lead && img && (
        <div className="relative aspect-square overflow-hidden bg-stone"><Image src={img.src} alt="" fill sizes="144px" className="object-cover object-top transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105" /></div>
      )}
    </article>
  );
}
