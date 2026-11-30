import type { Metadata } from "next";
import Link from "next/link";
import Media from "@/components/Media";
import ScrollReveal from "@/components/ScrollReveal";
import { notFound } from "next/navigation";
import { alternates, href, isLang, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProjects } from "@/data/localized";

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  if (!isLang(params.lang)) notFound();
  const t = getDict(params.lang).workPage;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(params.lang, "/work"),
  };
}

// Lead with the five refreshed flagship showcases, then the rest of the portfolio.
const PRIORITY_ORDER = ["snacky", "blackstone", "ringlink", "pullokiska", "ansari-group"];

export default function WorkPage({ params }: { params: { lang: Lang } }) {
  if (!isLang(params.lang)) notFound();
  const { lang } = params;
  const t = getDict(lang);
  const all = getProjects(lang);

  const projects = [
    ...PRIORITY_ORDER.map((slug) => all.find((p) => p.slug === slug)).filter(
      (p): p is NonNullable<typeof p> => Boolean(p)
    ),
    ...all.filter((p) => !PRIORITY_ORDER.includes(p.slug)),
  ];

  return (
    <div className="bg-white text-[#111111]">
      {/* Editorial overview header */}
      <section className="mx-auto max-w-[1440px] px-6 pb-12 pt-36 md:px-12 md:pb-16 md:pt-48 lg:px-16">
        <ScrollReveal>
          <h1 className="max-w-[22ch] font-sans text-[clamp(2.2rem,4.6vw,3.75rem)] font-normal leading-[1.12] tracking-[-0.035em] text-[#111111]">
            {t.workPage.heading}
          </h1>
        </ScrollReveal>
      </section>

      {/* 3-column case study grid */}
      <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-28 lg:px-16">
        <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const link = href(lang, `/work/${p.slug}`);
            const isEditorial = PRIORITY_ORDER.includes(p.slug);
            return (
              <ScrollReveal key={p.slug} delay={(i % 3) * 0.07}>
                <Link href={link} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[#F2F2F2]">
                    <Media
                      project={p}
                      position={isEditorial ? "object-center" : "object-top"}
                      pictureWord={t.project.picture}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      priority={i < 3}
                    />
                    {/* White circular arrow badge on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 left-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-[17px] text-[#111111] opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      →
                    </span>
                  </div>

                  <div className="mt-3">
                    <h2 className="text-[15px] font-normal tracking-[-0.01em] text-[#111111]">
                      {p.name}
                    </h2>
                    <p className="mt-0.5 text-[14px] leading-snug text-[#9A9A9A] transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
                      {p.tags.slice(0, 4).join(", ")}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Pre-footer two-tone CTA band */}
      <section className="mx-auto max-w-[1440px] px-6 pb-28 pt-12 md:px-12 md:pb-40 md:pt-20 lg:px-16">
        <ScrollReveal>
          <h2 className="max-w-[26ch] font-sans text-[clamp(2rem,4.2vw,3.5rem)] font-normal leading-[1.15] tracking-[-0.03em] text-[#111111]">
            {t.workPage.ctaLead}{" "}
            <Link
              href={href(lang, "/contact")}
              className="text-[#9E9E9E] transition-colors duration-300 hover:text-[#111111]"
            >
              {t.workPage.ctaMuted}
            </Link>
          </h2>

          <Link
            href={href(lang, "/contact")}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] px-6 py-3.5 text-[14px] font-normal text-[#111111] transition-colors duration-300 hover:bg-[#111111] hover:text-white"
          >
            <span>{t.workPage.ctaButton}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
