import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import clsx from "clsx";
import ScrollReveal from "@/components/ScrollReveal";
import ContactCta from "@/components/ContactCta";
import Media from "@/components/Media";
import { services as baseServices } from "@/data/services";
import { alternates, href, isLang, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProcess, getProjects, getServiceExtras, getServices } from "@/data/localized";

type Params = { lang: Lang; slug: string };

const EDITORIAL_SLUGS = new Set(["snacky", "blackstone", "ringlink", "ansari-group", "pullokiska"]);

export function generateStaticParams() {
  return baseServices.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Params;
}): Metadata {
  if (!isLang(params.lang)) notFound();
  const service = getServices(params.lang).find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: `${service.title} — NeaEras`,
    description: service.tagline,
    alternates: alternates(params.lang, `/services/${service.slug}`),
  };
}

export default function ServicePage({
  params,
}: {
  params: Params;
}) {
  if (!isLang(params.lang)) notFound();
  const { lang } = params;
  const dict = getDict(lang);
  const t = dict.service;
  const services = getServices(lang);
  const allExtras = getServiceExtras(lang);
  const allProjects = getProjects(lang);
  const process = getProcess(lang);

  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const extra = allExtras[service.slug];
  const next = services.find((s) => s.slug === service.nextSlug);
  const nextExtra = next ? allExtras[next.slug] : null;

  const relatedProjects = extra.projects
    .map((ref) => allProjects.find((p) => p.slug === ref.slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3);

  return (
    <article className="bg-white text-[#111111]">
      {/* Editorial Service Hero — centered column matching reference proportions */}
      <section className="mx-auto max-w-[860px] px-6 pb-8 pt-32 md:px-10 md:pb-10 md:pt-44">
        <ScrollReveal>
          {/* Service pill switcher */}
          <nav
            aria-label={dict.servicesSection.heading}
            className="flex flex-wrap items-center gap-2"
          >
            {services.map((s) => {
              const active = s.slug === service.slug;
              return (
                <Link
                  key={s.slug}
                  href={href(lang, `/services/${s.slug}`)}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "rounded-full px-4 py-1.5 text-[13px] transition-colors duration-200",
                    active
                      ? "bg-[#111111] text-white"
                      : "bg-[#F4F4F4] text-[#666666] hover:bg-[#EAEAEA] hover:text-[#111111]"
                  )}
                >
                  {allExtras[s.slug].short}
                </Link>
              );
            })}
          </nav>

          <div className="mt-12 md:mt-16">
            <div className="text-[13px] font-normal text-[#9A9A9A] md:text-[14px]">
              {t.service}
            </div>
            <h1 className="mt-2.5 font-sans text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.032em] text-[#111111]">
              {service.title}
            </h1>
          </div>
        </ScrollReveal>
      </section>

      {/* Centered Editorial Cover Image */}
      {extra.image && (
        <section className="mx-auto max-w-[860px] px-6 md:px-10">
          <ScrollReveal>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] bg-[#F2F2F2]">
              <Image
                src={extra.image}
                alt={service.title}
                fill
                priority
                sizes="(max-width: 860px) 100vw, 860px"
                className="object-cover object-center"
              />
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Below-Cover Split Intro + Capability Cards */}
      <section className="mx-auto max-w-[860px] px-6 py-16 md:px-10 md:py-24">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.34fr_0.66fr] md:gap-12">
            <div>
              <h2 className="text-[15px] font-normal text-[#111111]">
                {t.get}
              </h2>
              <ul className="mt-4 space-y-1.5 text-[14px] leading-[1.65] text-[#9A9A9A] md:text-[15px]">
                {extra.cards.map((c) => (
                  <li key={c.title}>{c.title}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-sans text-[22px] font-normal leading-[1.32] tracking-[-0.025em] text-[#111111] sm:text-[26px] md:text-[30px]">
                {extra.lead} {service.tagline}
              </p>
              <p className="mt-5 text-[15px] leading-[1.65] text-[#666666] md:text-[16px]">
                {service.description}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {extra.cards.map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 0.05}>
              <div className="flex h-full flex-col rounded-[8px] bg-[#F7F7F7] p-6">
                <h3 className="text-[15px] font-medium tracking-[-0.015em] text-[#111111]">
                  {c.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.58] text-[#7A7A7A]">
                  {c.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Numbered Swiss Editorial Details */}
      <div className="mx-auto max-w-[860px] px-6 md:px-10">
        {/* 01 — What you get */}
        <section className="border-t border-black/[0.08] py-16 md:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] text-[#9A9A9A]">01</span>
              <h2 className="text-[15px] font-medium text-[#111111]">{t.get}</h2>
            </div>
            <ul className="divide-y divide-black/[0.08] border-b border-t border-black/[0.08]">
              {service.deliverables.map((d) => (
                <ScrollReveal key={d}>
                  <li className="py-4 text-[17px] font-normal tracking-[-0.015em] text-[#111111] md:py-5 md:text-[19px]">
                    {d}
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          </div>
        </section>

        {/* 02 — Good fit if */}
        <section className="border-t border-black/[0.08] py-16 md:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] text-[#9A9A9A]">02</span>
              <h2 className="text-[15px] font-medium text-[#111111]">{t.fit}</h2>
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {service.whereItFits.map((f, i) => (
                <ScrollReveal key={f} delay={i * 0.05}>
                  <div className="h-full rounded-[8px] bg-[#F7F7F7] p-6 text-[15px] leading-[1.55] text-[#222222] md:text-[16px]">
                    {f}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 03 — At the end */}
        <section className="border-t border-black/[0.08] py-16 md:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] text-[#9A9A9A]">03</span>
              <h2 className="text-[15px] font-medium text-[#111111]">{t.end}</h2>
            </div>
            <ol className="space-y-5">
              {service.whatYoullHave.map((w, i) => (
                <ScrollReveal key={w} delay={i * 0.05}>
                  <li className="flex items-baseline gap-4 text-[17px] leading-[1.5] text-[#111111] md:text-[19px]">
                    <span className="w-6 shrink-0 font-mono text-[12px] text-[#9A9A9A]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{w}</span>
                  </li>
                </ScrollReveal>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 — How we work */}
        <section className="border-t border-black/[0.08] py-16 md:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] text-[#9A9A9A]">04</span>
              <h2 className="text-[15px] font-medium text-[#111111]">{t.how}</h2>
            </div>
            <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
              {process.map((p, i) => (
                <ScrollReveal key={p.num} delay={i * 0.06}>
                  <div className="font-mono text-[12px] text-[#9A9A9A]">{p.num}</div>
                  <h3 className="mt-2 text-[17px] font-medium tracking-[-0.015em] text-[#111111]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#7A7A7A] md:text-[15px]">
                    {p.description}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 05 — Questions (FAQ) */}
        <section className="border-t border-black/[0.08] py-16 md:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] text-[#9A9A9A]">05</span>
              <h2 className="text-[15px] font-medium text-[#111111]">{t.questions}</h2>
            </div>
            <div className="divide-y divide-black/[0.08] border-b border-t border-black/[0.08]">
              {service.faq.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-medium tracking-[-0.01em] text-[#111111] md:text-[18px] [&::-webkit-details-marker]:hidden">
                    <span>{f.q}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[20px] font-light text-[#8E8E8E] transition-all duration-300 group-hover:bg-[#F2F2F2] group-hover:text-[#111111] group-open:rotate-45 group-open:bg-[#111111] group-open:text-white"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-6 pr-8 text-[15px] leading-[1.65] text-[#666666]">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
          <ScrollReveal>
            <div className="mb-6 flex items-center justify-between border-t border-black/[0.08] pt-12">
              <span className="text-[15px] font-normal text-[#111111]">
                {dict.servicesSection.projects}
              </span>
              <Link
                href={href(lang, "/work")}
                className="text-[14px] text-[#8E8E8E] transition-colors hover:text-[#111111]"
              >
                {dict.featured.all} ↗
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((p, i) => (
              <ScrollReveal key={p.slug} delay={i * 0.08}>
                <Link href={href(lang, `/work/${p.slug}`)} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[#F2F2F2]">
                    <Media
                      project={p}
                      position={EDITORIAL_SLUGS.has(p.slug) ? "object-center" : "object-top"}
                      pictureWord={dict.project.picture}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 left-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-[17px] text-[#111111] opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      →
                    </span>
                  </div>
                  <div className="mt-3 text-[15px] font-normal text-[#111111]">
                    {p.name}
                  </div>
                  <div className="mt-0.5 text-[14px] text-[#9A9A9A]">
                    {p.category}
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* Next Service Card */}
      {next && nextExtra && (
        <section className="mx-auto max-w-[1440px] px-6 pb-8 pt-6 md:px-12 lg:px-16">
          <ScrollReveal>
            <Link
              href={href(lang, `/services/${next.slug}`)}
              className="group flex flex-col justify-between gap-6 rounded-[12px] bg-[#F7F7F7] p-8 transition-colors duration-300 hover:bg-[#F0F0F0] md:flex-row md:items-center md:p-12"
            >
              <div>
                <div className="text-[13px] text-[#8E8E8E]">{t.next}</div>
                <div className="mt-2 font-sans text-[28px] font-normal leading-tight tracking-[-0.03em] text-[#111111] md:text-[40px]">
                  {next.title}
                </div>
                <p className="mt-2 max-w-lg text-[15px] text-[#7A7A7A]">
                  {nextExtra.lead}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[20px] text-[#111111] shadow-sm transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#111111] group-hover:text-white"
              >
                →
              </span>
            </Link>
          </ScrollReveal>
        </section>
      )}

      {/* Unified Pre-Footer Contact CTA */}
      <ContactCta lang={lang} />
    </article>
  );
}
