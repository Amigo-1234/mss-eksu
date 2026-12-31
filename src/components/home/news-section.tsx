import Link from "next/link";
import { getArticles } from "@/lib/content";
import { ArticleCard } from "@/components/news/article-card";

export async function NewsSection() {
  const all = await getArticles();
  const lead = all.find((a) => a.featured) ?? all[0];
  const rest = all.filter((a) => a !== lead).slice(0, 4);
  return (
    <section aria-labelledby="news-title" className="bg-ivory">
      <div className="shell section">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 id="news-title" className="display text-title">From the community</h2>
          <Link href="/news" className="link-line py-1 font-semibold text-emerald">All news</Link>
        </div>
        <div className="mt-6 grid gap-x-14 gap-y-7 md:mt-10 md:gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <ArticleCard article={lead} variant="lead" compact />
          <div className="self-start max-md:[&>:nth-child(n+3)]:hidden border-b border-line lg:-mt-6 lg:[&>:first-child]:border-t-0">{rest.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        </div>
      </div>
    </section>
  );
}
