import Link from "next/link";
import Media from "./Media";
import ScrollReveal from "./ScrollReveal";
import { href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProjects } from "@/data/localized";

const FEATURED_SLUGS = ["snacky", "blackstone"] as const;

/** Home page selected cases: two large editorial cards (Snacky & Black Stone) on white. */
export default function FeaturedWork({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const allProjects = getProjects(lang);
  const featured = FEATURED_SLUGS.map((slug) =>
    allProjects.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="bg-white text-[#111111]">
      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-6 md:px-12 md:pb-36 md:pt-10 lg:px-16">
        <ScrollReveal>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[15px] font-normal tracking-[-0.01em] text-[#111111] md:text-[16px]">
              {t.featured.label}
            </h2>
            <Link
              href={href(lang, "/work")}
              className="group inline-flex items-center gap-1.5 text-[15px] font-normal text-[#8E8E8E] transition-colors hover:text-[#111111] md:text-[16px]"
            >
              <span>{t.featured.all}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-2">
          {featured.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 0.1}>
              <Link
                href={href(lang, `/work/${project.slug}`)}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[#F2F2F2]">
                  <Media
                    project={project}
                    position="object-center"
                    pictureWord={t.project.picture}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Floating white circular arrow badge on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 left-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-white text-[18px] text-[#111111] opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    →
                  </span>
                </div>

                <div className="mt-3.5">
                  <div className="text-[15px] font-normal tracking-[-0.01em] text-[#111111] md:text-[16px]">
                    {project.name}
                  </div>
                  <div className="mt-0.5 text-[14px] text-[#9A9A9A] transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
                    {project.tags.slice(0, 4).join(", ")}
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
