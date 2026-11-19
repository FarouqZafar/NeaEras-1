import Link from "next/link";
import WorkNameList from "./WorkNameList";
import { href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProjects } from "@/data/localized";

/** Home page work section: a list of large project names on black. */
export default function FeaturedWork({ lang }: { lang: Lang }) {
  const t = getDict(lang).featured;
  const items = getProjects(lang).map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    year: p.year,
    cover: p.images[0] ?? null,
    color: p.color,
    link: href(lang, `/work/${p.slug}`),
  }));

  return (
    <section className="bg-ink px-5 py-24 text-warm md:px-[6vw] md:py-36">
      <div className="mb-10 flex items-end justify-between md:mb-16">
        <div className="label">{t.label}</div>
        <div className="label">({String(items.length).padStart(2, "0")})</div>
      </div>
      <WorkNameList items={items} />
      <div className="mt-16 md:mt-24">
        <Link
          href={href(lang, "/work")}
          className="inline-flex items-center gap-3 rounded-full border border-warm px-6 py-3 text-xs font-medium uppercase tracking-wide transition-colors hover:border-accent hover:bg-accent hover:text-ink"
        >
          {t.all}
        </Link>
      </div>
    </section>
  );
}
