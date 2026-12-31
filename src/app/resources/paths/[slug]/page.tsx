import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PathSteps } from "@/components/learning/path-steps";
import { learningPaths } from "@/data/learning";

export const generateStaticParams = () => learningPaths.map((p) => ({ slug: p.slug }));
const find = async (params: Promise<{ slug: string }>) => { const { slug } = await params; return learningPaths.find((p) => p.slug === slug); };
export async function generateMetadata({ params }: PageProps<"/resources/paths/[slug]">): Promise<Metadata> {
  const p = await find(params);
  return p ? { title: p.title, description: p.summary } : { title: "Path not found" };
}
export default async function PathPage({ params }: PageProps<"/resources/paths/[slug]">) {
  const p = await find(params);
  if (!p) notFound();
  return (
    <section className="bg-ivory">
      <div className="shell grid gap-x-20 gap-y-10 pb-24 pt-8 md:pb-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Link href="/resources#paths" className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald"><ArrowLeft aria-hidden className="size-4" />All paths</Link>
          <p className="mt-6 font-semibold text-laterite">{p.subject}</p><h1 className="display mt-1 text-title">{p.title}</h1><p className="mt-5 max-w-[42ch] text-lg text-muted">{p.summary}</p><p className="mt-4 text-muted">{p.effort}. Your place is kept on this device.</p>
        </div>
        <div className="lg:pt-14"><h2 className="sr-only">Steps</h2><PathSteps path={p} /></div>
      </div>
    </section>
  );
}
