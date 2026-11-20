import type { Metadata } from "next";
import Link from "next/link";
import Media from "@/components/Media";
import ScrollReveal from "@/components/ScrollReveal";
import { alternates, href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProjects } from "@/data/localized";

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = getDict(params.lang).workPage;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(params.lang, "/work"),
  };
}

const WARM = "#F2ECE7";
const INK = "#151515";

// Each project is a band. Its picture sits half on the band before it
// and half on its own band. The bands change between dark and light.
export default function WorkPage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = getDict(lang);
  const projects = getProjects(lang);
  const intro = t.workPage.text.charAt(0).toLocaleUpperCase(lang) + t.workPage.text.slice(1);

  return (
    <>
      <section className="bg-warm px-5 pt-36 text-ink md:px-[6vw] md:pt-[210px]">
        <div className="text-[10px] uppercase tracking-[0.12em]">{t.workPage.label}</div>
        <h1 className="mt-5 font-serif text-[13vw] leading-[1.05] tracking-[-0.02em] md:max-w-[62%] md:text-[104px]">
          {t.workPage.heading}
        </h1>
        <p className="mt-10 max-w-[26rem] text-lg leading-[1.45] md:ml-[51.5%] md:text-[19px]">
          {intro}
        </p>
      </section>

      {projects.map((p, i) => {
        const dark = i % 2 === 0;
        const from = dark ? WARM : INK;
        const to = dark ? INK : WARM;
        const link = href(lang, `/work/${p.slug}`);
        return (
          <article key={p.slug}>
            <div
              className="px-5 pt-14 md:px-[6vw] md:pt-24"
              style={{ background: `linear-gradient(to bottom, ${from} 50%, ${to} 50%)` }}
            >
              <ScrollReveal>
                <Link
                  href={link}
                  data-cursor={t.featured.view}
                  aria-label={p.name}
                  className="group relative block aspect-[16/10] overflow-hidden rounded-lg bg-smoke md:aspect-video"
                >
                  <Media
                    project={p}
                    pictureWord={t.project.picture}
                    sizes="100vw"
                    priority={i === 0}
                  />
                </Link>
              </ScrollReveal>
            </div>

            <div
              className={`px-5 pb-16 pt-10 md:px-[6vw] md:pb-28 md:pt-16 ${
                dark ? "bg-ink text-warm" : "bg-warm text-ink"
              }`}
            >
              <ScrollReveal className="grid gap-8 md:grid-cols-[51.5%_1fr]">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.12em] opacity-70">
                    {p.num} — {p.category}
                  </div>
                  <h2 className="mt-4 font-serif text-5xl leading-[1.05] tracking-[-0.02em] md:pr-10 md:text-[72px]">
                    {p.name}
                  </h2>
                </div>
                <div className="md:pt-8">
                  <p className="max-w-[26rem] text-lg leading-[1.45] md:text-[19px]">
                    {p.caption}
                  </p>
                  <dl className="mt-6 text-[15px] leading-[1.6] opacity-80">
                    <div className="flex gap-1.5">
                      <dt>{t.project.scope} |</dt>
                      <dd>{p.category}</dd>
                    </div>
                    {p.year && (
                      <div className="flex gap-1.5">
                        <dt>{t.project.year} |</dt>
                        <dd>{p.year}</dd>
                      </div>
                    )}
                  </dl>
                  <Link
                    href={link}
                    className="mt-8 inline-flex items-center gap-3 text-[15px] underline decoration-1 underline-offset-4 hover:text-accent"
                  >
                    {t.workPage.view} <span aria-hidden>→</span>
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </article>
        );
      })}
    </>
  );
}
