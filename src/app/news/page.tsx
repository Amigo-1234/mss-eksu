import type { Metadata } from "next";
import Link from "next/link";
import type { Article } from "@/types/content";
import { getArticles } from "@/lib/content";
import { NewsBrowser } from "@/components/news/news-browser";
import { NewsletterPanel } from "@/components/news/newsletter-panel";
import { ArticleCard } from "@/components/news/article-card";

export const metadata: Metadata = { title: "News", description: "Reports, announcements and articles from the MSSN EKSU community." };
const text = (a: Article) => [a.title, a.dek, a.author, ...a.body].join(" ");

export default async function NewsPage() {
  const all = await getArticles();
  const lead = all.find((a) => a.featured) ?? all[0];
  return (
    <>
      <section className="bg-ivory">
        <div className="shell pb-20 pt-12 md:pb-28 md:pt-20">
          <h1 className="display text-title">News</h1>
          <NewsBrowser categories={[...new Set(all.map((a) => a.category))]} items={all.filter((a) => a !== lead).map((a) => ({ slug: a.slug, category: a.category, text: text(a), node: <ArticleCard article={a} /> }))} lead={{ slug: lead.slug, category: lead.category, text: text(lead), node: <ArticleCard article={lead} variant="lead" />, row: <ArticleCard article={lead} /> }} />
          <div className="mt-16 grid gap-x-16 gap-y-8 border-t border-line pt-10 md:grid-cols-2">
            <div><h2 className="display text-heading">Friday Letters</h2><p className="mt-3 max-w-[46ch] text-muted">A short reflection for Jumu&apos;ah, written by members and checked before it is posted.</p><Link href="/news/friday-letters" className="link-line mt-3 inline-block py-1 font-semibold text-emerald">About the series</Link></div>
            <div><h2 className="display text-heading">Write for us</h2><p className="mt-3 max-w-[46ch] text-muted">Report a programme, share what helped you study, or send photographs you took yourself.</p><Link href="/contact?topic=press" className="link-line mt-3 inline-block py-1 font-semibold text-emerald">Send an idea</Link></div>
          </div>
        </div>
      </section>
      <section id="newsletter" className="bg-emerald text-ivory"><div className="shell section"><NewsletterPanel /></div></section>
    </>
  );
}
