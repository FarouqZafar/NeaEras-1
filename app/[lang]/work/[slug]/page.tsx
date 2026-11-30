import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Media from "@/components/Media";
import ScrollReveal from "@/components/ScrollReveal";
import ContactCta from "@/components/ContactCta";
import { projects as baseProjects } from "@/data/projects";
import { alternates, href, isLang, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProjects } from "@/data/localized";

type Params = { lang: Lang; slug: string };

const EDITORIAL_SLUGS = new Set(["snacky", "blackstone", "ringlink", "ansari-group", "pullokiska"]);
const PORTRAIT_SLUGS = new Set(["pullokiska"]);

export function generateStaticParams() {
  return baseProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Params;
}): Metadata {
  if (!isLang(params.lang)) notFound();
  const project = getProjects(params.lang).find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: `${project.name} — NeaEras`,
    description: project.description,
    alternates: alternates(params.lang, `/work/${project.slug}`),
  };
}

export default function ProjectPage({
  params,
}: {
  params: Params;
}) {
  if (!isLang(params.lang)) notFound();
  const { lang } = params;
  const dict = getDict(lang);
  const t = dict.project;
  const projects = getProjects(lang);
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const gallery = project.images.slice(1);
  const imgPosition = EDITORIAL_SLUGS.has(project.slug) ? "object-center" : "object-top";
  const nextPosition = EDITORIAL_SLUGS.has(next.slug) ? "object-center" : "object-top";
  const isPortrait = PORTRAIT_SLUGS.has(project.slug);

  const facts = [
    { label: t.client, value: project.name },
    { label: t.scope, value: project.category },
    { label: t.year, value: project.year },
  ].filter((f) => f.value);

  return (
    <article className="bg-white text-[#111111]">
      {/* Editorial Case Study Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pb-12 pt-32 md:px-12 md:pb-16 md:pt-44 lg:px-16">
        <ScrollReveal>
          <Link
            href={href(lang, "/work")}
            className="group inline-flex items-center gap-2 text-[14px] text-[#8E8E8E] transition-colors hover:text-[#111111]"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-x-1"
            >
              ←
            </span>
            <span>{dict.featured.all}</span>
          </Link>

          <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-[780px]">
              <div className="text-[14px] text-[#8E8E8E]">{project.category}</div>
              <h1 className="mt-4 font-sans text-[clamp(2.4rem,5.5vw,4.6rem)] font-normal leading-[1.06] tracking-[-0.038em] text-[#111111]">
                {project.headline}
              </h1>
            </div>

            <div className="flex flex-col gap-6 lg:min-w-[300px] lg:pb-1">
              <dl className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-black/[0.08] pt-5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-y-3">
                {facts.map((f) => (
                  <div key={f.label} className="flex flex-col lg:flex-row lg:justify-between lg:gap-6">
                    <dt className="text-[13px] text-[#9A9A9A]">{f.label}</dt>
                    <dd className="mt-0.5 text-[14px] font-medium text-[#111111] lg:mt-0 lg:text-right">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#F2F2F2] px-5 py-2.5 text-[13px] font-medium text-[#111111] transition-colors duration-300 hover:bg-[#111111] hover:text-white"
                >
                  <span>{t.visit.replace(/\s*→\s*$/, "")}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              )}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Hero Visual Plate */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {isPortrait && project.images.length >= 2 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[0, 1].map((i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[10px] bg-[#F2F2F2]">
                  <Media
                    project={project}
                    index={i}
                    position={imgPosition}
                    pictureWord={t.picture}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal>
            <div className="group relative aspect-[16/10] overflow-hidden rounded-[10px] bg-[#F2F2F2] md:aspect-[16/9]">
              <Media
                project={project}
                position={imgPosition}
                pictureWord={t.picture}
                sizes="100vw"
                priority
              />
            </div>
          </ScrollReveal>
        )}
      </section>

      {/* Lead Statement & Overview */}
      <section className="mx-auto max-w-[960px] px-6 py-20 md:px-10 md:py-32">
        <ScrollReveal>
          <h2 className="font-sans text-[24px] font-normal leading-[1.28] tracking-[-0.025em] text-[#111111] sm:text-[30px] md:text-[36px]">
            {project.statement}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-black/[0.08] pt-8 md:grid-cols-[1.25fr_0.75fr] md:gap-12">
            <p className="text-[15px] leading-[1.65] text-[#666666] md:text-[16px]">
              {project.description}
            </p>
            <div className="flex flex-wrap content-start gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F5F5F5] px-3.5 py-1.5 text-[12px] font-normal text-[#555555]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 01 — The Challenge */}
      <section className="mx-auto max-w-[960px] px-6 pb-16 md:px-10 md:pb-24">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-4 border-t border-black/[0.08] pt-10 md:grid-cols-[0.36fr_0.64fr] md:gap-10">
            <div className="flex items-baseline gap-3">
              <span className="text-[12px] font-mono text-[#9A9A9A]">01</span>
              <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#111111]">
                {t.challenge}
              </h3>
            </div>
            <p className="text-[17px] font-normal leading-[1.6] tracking-[-0.01em] text-[#333333] md:text-[19px]">
              {project.challenge}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Gallery Pair */}
      {(isPortrait ? project.images.length >= 4 : gallery.length >= 2) && (
        <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-28 lg:px-16">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {(isPortrait ? [2, 3] : [1, 2]).map((i, idx) => (
              <ScrollReveal key={i} delay={idx * 0.08}>
                <div
                  className={`group relative overflow-hidden rounded-[10px] bg-[#F2F2F2] ${
                    isPortrait ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                >
                  <Media
                    project={project}
                    position={imgPosition}
                    pictureWord={t.picture}
                    index={i}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* 02 — The Solution */}
      <section className="mx-auto max-w-[960px] px-6 pb-16 md:px-10 md:pb-24">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-4 border-t border-black/[0.08] pt-10 md:grid-cols-[0.36fr_0.64fr] md:gap-10">
            <div className="flex items-baseline gap-3">
              <span className="text-[12px] font-mono text-[#9A9A9A]">02</span>
              <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#111111]">
                {t.solution}
              </h3>
            </div>
            <div>
              <p className="text-[17px] font-normal leading-[1.6] tracking-[-0.01em] text-[#333333] md:text-[19px]">
                {project.solution}
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-3">
                {project.solutionPoints.map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-start gap-4 rounded-[8px] bg-[#F7F7F7] px-5 py-4 text-[15px] leading-[1.55] text-[#222222]"
                  >
                    <span className="mt-0.5 shrink-0 font-mono text-[12px] text-[#9A9A9A]">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Wide Feature Plate (Landscape projects) or Final Portrait Spread */}
      {isPortrait && project.images.length >= 6 ? (
        <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-28 lg:px-16">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[4, 5].map((i, idx) => (
              <ScrollReveal key={i} delay={idx * 0.08}>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[10px] bg-[#F2F2F2]">
                  <Media
                    project={project}
                    position={imgPosition}
                    pictureWord={t.picture}
                    index={i}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      ) : (
        !isPortrait &&
        gallery.length >= 3 && (
          <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-28 lg:px-16">
            <ScrollReveal>
              <div className="group relative aspect-[16/10] overflow-hidden rounded-[10px] bg-[#F2F2F2]">
                <Media
                  project={project}
                  position={imgPosition}
                  pictureWord={t.picture}
                  index={3}
                  sizes="100vw"
                />
              </div>
            </ScrollReveal>
          </section>
        )
      )}

      {/* 03 — The Impact */}
      <section className="mx-auto max-w-[960px] px-6 pb-16 md:px-10 md:pb-24">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-4 border-t border-black/[0.08] pt-10 md:grid-cols-[0.36fr_0.64fr] md:gap-10">
            <div className="flex items-baseline gap-3">
              <span className="text-[12px] font-mono text-[#9A9A9A]">03</span>
              <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#111111]">
                {t.impact}
              </h3>
            </div>
            <p className="text-[17px] font-normal leading-[1.6] tracking-[-0.01em] text-[#333333] md:text-[19px]">
              {project.impact}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Closing Gallery Plates */}
      {!isPortrait && (project.mobile || gallery.length >= 4) && (
        <section className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 md:pb-32 lg:px-16">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {gallery.length >= 4 && (
              <ScrollReveal>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-[10px] bg-[#F2F2F2]">
                  <Media
                    project={project}
                    position={imgPosition}
                    pictureWord={t.picture}
                    index={4}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </ScrollReveal>
            )}

            {project.mobile && (
              <ScrollReveal delay={0.08}>
                <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-[10px] bg-[#F4F4F4]">
                  <div className="relative h-[84%] aspect-[390/844] overflow-hidden rounded-[1.8rem] border-[6px] border-[#111111] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.14)]">
                    <Image
                      src={project.mobile}
                      alt={`${project.name} — ${t.onPhone}`}
                      fill
                      sizes="300px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </ScrollReveal>
            )}

            {gallery.length >= 6 &&
              [5, 6].map((i) => {
                const fullWidth = i === 6 && !project.mobile;
                return (
                  <ScrollReveal key={i} className={fullWidth ? "md:col-span-2" : undefined}>
                    <div
                      className={`group relative overflow-hidden rounded-[10px] bg-[#F2F2F2] ${
                        fullWidth ? "aspect-[16/10]" : "aspect-[4/3]"
                      }`}
                    >
                      <Media
                        project={project}
                        position={imgPosition}
                        pictureWord={t.picture}
                        index={i}
                        sizes={fullWidth ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                      />
                    </div>
                  </ScrollReveal>
                );
              })}
          </div>
        </section>
      )}

      {/* Next Case Study Editorial Card */}
      <section className="mx-auto max-w-[1440px] px-6 pb-8 md:px-12 lg:px-16">
        <ScrollReveal>
          <div className="border-t border-black/[0.08] pt-14 md:pt-20">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-[14px] text-[#8E8E8E]">{t.next}</span>
              <Link
                href={href(lang, "/work")}
                className="text-[14px] text-[#8E8E8E] transition-colors hover:text-[#111111]"
              >
                {dict.featured.all} ↗
              </Link>
            </div>

            <Link
              href={href(lang, `/work/${next.slug}`)}
              className="group grid grid-cols-1 items-center gap-8 rounded-[12px] bg-[#F7F7F7] p-6 transition-colors duration-300 hover:bg-[#F1F1F1] md:grid-cols-2 md:gap-12 md:p-10"
            >
              <div className="flex flex-col justify-between">
                <span className="text-[13px] text-[#8E8E8E]">{next.category}</span>
                <h3 className="mt-3 font-sans text-[30px] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] md:text-[42px]">
                  {next.name}
                </h3>
                <p className="mt-4 max-w-md text-[15px] leading-[1.6] text-[#666666]">
                  {next.description}
                </p>
                <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-[#111111] shadow-sm transition-colors duration-300 group-hover:bg-[#111111] group-hover:text-white">
                  <span>{dict.workPage.view}</span>
                  <span aria-hidden="true">→</span>
                </span>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[#E8E8E8]">
                <Media
                  project={next}
                  position={nextPosition}
                  pictureWord={t.picture}
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-[17px] text-[#111111] opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                >
                  →
                </span>
              </div>
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Unified Pre-Footer Contact CTA */}
      <ContactCta lang={lang} />
    </article>
  );
}
