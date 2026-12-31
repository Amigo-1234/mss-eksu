import type { Article } from "@/types/content";
import { formatDate } from "@/lib/dates";
import { readingTime } from "@/lib/content";

export function ArticleMeta({ article, className }: { article: Article; className?: string }) {
  return (
    <p className={className}>
      <span className="font-semibold text-laterite">{article.category}</span>
      {article.publishedAt && <> · <time dateTime={article.publishedAt}>{formatDate(new Date(article.publishedAt))}</time></>}
      {" "}<span className="whitespace-nowrap">· {readingTime(article)} min read</span>
    </p>
  );
}
