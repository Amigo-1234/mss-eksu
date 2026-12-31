import Link from "next/link";
import { site } from "@/config/site";
import { footerNav } from "@/config/navigation";
import { ContactList } from "@/components/shared/contact-list";
import { getNow } from "@/lib/content";
import { Logo } from "./logo";

export async function SiteFooter() {
  const year = new Date(await getNow()).getUTCFullYear();
  return (
    <footer className="relative bg-emerald-dark text-ivory">
      <div aria-hidden className="arcade-edge text-ivory" />
      <div aria-hidden className="khatam absolute inset-x-0 bottom-0 top-7 text-gold/[0.055]" />
      <div className="shell relative pb-[calc(var(--dock)+2rem)] pt-10 md:pt-20">
        <div className="grid gap-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,2fr)] lg:gap-20">
          <div>
            <Logo className="h-[4.25rem] rounded-[2px] p-3" />
            <p className="display mt-5 max-w-[18ch] text-3xl leading-[1.1]">Rooted in faith, united in purpose.</p>
            <p className="mt-4 hidden max-w-[40ch] text-ivory/75 md:block">{site.legalName}, {site.branch}. A community for Muslim students in {site.city}.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 md:gap-y-12 md:grid-cols-3">
            {footerNav.map((g) => (
              <nav key={g.title} aria-label={g.title} className="max-md:last:col-span-2">
                <h2 className="font-semibold text-gold-light">{g.title}</h2>
                <ul className="mt-2 max-md:[nav:last-child>&]:columns-2 max-md:[nav:last-child>&]:gap-x-8">
                  {g.links.map((l) => <li key={l.href}><Link href={l.href} className="inline-flex min-h-9 md:min-h-10 items-center text-ivory/80 transition-colors hover:text-white">{l.label}</Link></li>)}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-9 grid md:mt-14 gap-x-12 gap-y-6 border-t border-ivory/15 pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <address className="not-italic">
            <ContactList className="flex flex-col gap-x-9 gap-y-3 sm:flex-row sm:flex-wrap" iconClassName="bg-ivory/10 text-gold-light group-hover/way:bg-gold-light group-hover/way:text-emerald-dark" valueClassName="text-ivory/85 transition-colors group-hover/way:text-white" />
          </address>
          <p className="text-sm text-ivory/65">© {year} MSSN EKSU. <Link href="/privacy" className="underline underline-offset-4">Privacy</Link></p>
        </div>
        {site.preview && <p className="mt-6 text-sm text-ivory/65">This is a design proposal. It is not an official MSSN EKSU publication.</p>}
      </div>
    </footer>
  );
}
