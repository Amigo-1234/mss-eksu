import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { articles } from "@/data/news";
import { getArticle, getArticles } from "@/lib/content";
import { ArticleCard } from "@/components/news/article-card";
import { ArticleMeta } from "@/components/news/article-meta";
import { PrintButton } from "@/components/news/article-tools";
import { Photo } from "@/components/shared/photo";
import { ShareButton } from "@/components/shared/share-button";
import { WhatsAppShare } from "@/components/shared/whatsapp-share";
import { BookmarkButton } from "@/components/resources/bookmark-button";

export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return { title: "Story not found" };
  return { title: a.title, description: a.dek, openGraph: { type: "article", title: a.title, description: a.dek, publishedTime: a.publishedAt ?? undefined, ...(a.image && { images: [{ url: a.image.src, width: a.image.width, height: a.image.height, alt: a.image.alt }] }) } };
}
export default async function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  const a = await getArticle((await params).slug);
  if (!a) notFound();
  const more = (await getArticles()).filter((x) => x.slug !== a.slug).slice(0, 3);
  const external = a.sourceHref?.startsWith("http");
  return (
    <article className="bg-ivory">
      <div aria-hidden className="read-progress no-print" />
      <div className="mx-auto max-w-[46rem] px-5 pt-8">
        <Link href="/news" className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald"><ArrowLeft aria-hidden className="size-4" />All news</Link>
        <ArticleMeta article={a} className="mt-8 text-muted" />
        <h1 className="display mt-3 text-[clamp(2.5rem,1.8rem+3vw,4.4rem)] leading-[1]">{a.title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-muted">{a.dek}</p>
        <p className="mt-6 border-t border-line pt-4 text-sm">{a.author}</p>
      </div>
      {a.image && <Photo photo={a.image} sizes="(min-width:1100px) 1040px, 100vw" preload className="mx-auto mt-8 max-w-[65rem] px-0 md:px-5 [&_figcaption]:px-5 [&_figcaption]:md:px-0" />}
      <div className="mx-auto max-w-[46rem] px-5 pb-20 pt-10">
        <div className="space-y-6 text-[1.125rem] leading-[1.8]">{a.body.map((p) => <p key={p}>{p}</p>)}</div>
        {a.quotation && <figure className="my-10 border-y border-line py-8"><p lang="ar" dir="rtl" className="arabic text-3xl text-emerald">{a.quotation.arabic}</p><blockquote className="mt-4 text-lg">{a.quotation.translation}</blockquote><figcaption className="mt-2 text-muted">{a.quotation.reference}</figcaption></figure>}
        {a.sourceHref && <p className="mt-9"><span className="block text-sm text-muted">Source or further reading</span>{external ? <a href={a.sourceHref} target="_blank" rel="noopener" className="link-line py-1 font-semibold text-emerald">{a.sourceLabel}</a> : <Link href={a.sourceHref} className="link-line py-1 font-semibold text-emerald">{a.sourceLabel}</Link>}</p>}
        <div className="no-print mt-10 flex flex-wrap gap-2.5 border-t border-line pt-7"><WhatsAppShare variant="outline" size="sm" text={a.title} path={`/news/${a.slug}`} label="WhatsApp" /><ShareButton variant="outline" size="sm" title={a.title} path={`/news/${a.slug}`} /><PrintButton /><BookmarkButton variant="outline" size="sm" item={{ id: `news-${a.slug}`, title: a.title, excerpt: a.dek, href: `/news/${a.slug}` }} /></div>
      </div>
      <aside aria-label="More news" className="no-print bg-white"><div className="shell py-16 md:py-24"><h2 className="display text-heading">More from the community</h2><div className="mt-6 grid gap-x-12 border-b border-line lg:grid-cols-3">{more.map((m) => <ArticleCard key={m.slug} article={m} />)}</div></div></aside>
    </article>
  );
}
