import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { events } from "@/data/events";
import { learningPaths } from "@/data/learning";
import { articles } from "@/data/news";
import { surahs } from "@/lib/content";

const pages = ["", "/about", "/leadership", "/programmes", "/events", "/dawah-weekend", "/prayer-times", "/resources", "/resources/quran", "/resources/adhkar", "/resources/lectures", "/academic-support", "/freshers", "/community", "/prayer-locations", "/my-mssn", "/resources/arabic", "/resources/reminders", "/sisters", "/opportunities", "/welfare", "/ask-mssn", "/feedback", "/alumni", "/ramadan", "/news", "/news/friday-letters", "/gallery", "/donate", "/contact", "/faq", "/privacy"];
/** Empty during private preview; complete once the site is live. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (site.preview) return [];
  return [...pages, ...events.map((e) => `/events/${e.slug}`), ...articles.map((a) => `/news/${a.slug}`), ...learningPaths.map((p) => `/resources/paths/${p.slug}`), ...surahs.map((s) => `/resources/quran/${s.number}`)].map((p) => ({ url: site.url + p }));
}
