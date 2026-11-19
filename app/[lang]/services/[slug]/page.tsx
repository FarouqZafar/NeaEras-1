import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";
import Image from "next/image";
import Row from "@/components/Row";
import ContactCta from "@/components/ContactCta";
import { services as baseServices } from "@/data/services";
import { alternates, href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProcess, getServiceExtras, getServices } from "@/data/localized";

type Params = { lang: Lang; slug: string };

export function generateStaticParams() {
  return baseServices.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Params;
}): Metadata {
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
  const { lang } = params;
  const t = getDict(lang).service;
  const services = getServices(lang);
  const process = getProcess(lang);
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const extra = getServiceExtras(lang)[service.slug];
  const next = services.find((s) => s.slug === service.nextSlug);

  // Shrink the giant title so its longest word fits the screen.
  // One capital letter is about 0.68 of the font size wide.
  const longest = Math.max(...service.title.split(/\s+/).map((w) => w.length));
  const fit = { "--fit": `${(88 / (0.68 * longest)).toFixed(2)}vw` } as React.CSSProperties;

  return (
    <>
      <section className="px-5 pb-8 pt-28 md:px-6 md:pb-12 md:pt-44">
        <div className="font-display text-xl font-extrabold uppercase tracking-tight md:text-[34px]">
          {t.service} {service.num.replace("S", "")} —
        </div>
        <h1
          style={fit}
          className="mt-2 text-balance font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[length:min(12.5vw,var(--fit))] md:mt-4 md:text-[length:min(10.5vw,var(--fit))]"
        >
          {service.title}
        </h1>
      </section>

      <section className="bg-black px-5 py-16 text-white md:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-2xl leading-snug md:text-[32px]">{extra.lead}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              {service.tagline} {service.description}
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-smoke">
            {extra.image ? (
              <Image
                src={extra.image}
                alt=""
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
            ) : (
              <div
                className="absolute inset-0 grid place-items-center font-display text-[8vw] font-extrabold uppercase tracking-tightest text-black md:text-[5vw]"
                style={{
                  background:
                    "radial-gradient(80% 90% at 20% 20%, #FFC2B0 0%, transparent 70%), #F6E7D3",
                }}
              >
                {extra.short}
              </div>
            )}
          </div>
        </div>

        <div className="no-scrollbar -mx-5 mt-8 flex snap-x gap-4 overflow-x-auto px-5 md:-mx-6 md:px-6">
          {extra.cards.map((c) => (
            <div
              key={c.title}
              className="flex min-h-[190px] w-[78vw] shrink-0 snap-start flex-col rounded-xl bg-white p-6 text-black sm:w-[340px]"
            >
              <h2 className="font-display text-lg font-extrabold uppercase tracking-tight">
                {c.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-20 md:pt-32">
        <Row label={t.get}>
          <ul className="border-b hairline">
            {service.deliverables.map((d) => (
              <ScrollReveal key={d}>
                <li className="border-t hairline py-5 text-xl font-medium tracking-tight md:text-2xl">
                  {d}
                </li>
              </ScrollReveal>
            ))}
          </ul>
        </Row>

        <Row label={t.fit}>
          <div className="grid gap-3 sm:grid-cols-2">
            {service.whereItFits.map((f) => (
              <ScrollReveal key={f}>
                <div className="h-full rounded-xl bg-warm p-6 text-lg leading-snug md:p-8">
                  {f}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Row>

        <Row label={t.end}>
          <ol className="space-y-6">
            {service.whatYoullHave.map((w, i) => (
              <ScrollReveal key={w}>
                <li className="flex items-baseline gap-5 text-xl leading-snug md:text-2xl">
                  <span className="label w-6 shrink-0 text-ink/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="max-w-2xl">{w}</span>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </Row>

        <Row label={t.how}>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-4">
            {process.map((p) => (
              <ScrollReveal key={p.num}>
                <div className="label text-ink/50">{p.num}</div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
                  {p.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </Row>

        <Row label={t.questions}>
          <div className="border-b hairline">
            {service.faq.map((f) => (
              <details key={f.q} className="group border-t hairline">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium tracking-tight md:text-2xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="shrink-0 text-3xl font-light transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-8 leading-relaxed text-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </Row>

        {next && (
          <Link
            href={href(lang, `/services/${next.slug}`)}
            className="group block border-t hairline px-5 py-14 md:px-6 md:py-20"
          >
            <div className="label text-ink/60">{t.next}</div>
            <div className="mt-4 flex items-end justify-between gap-6">
              <span className="min-w-0 font-display text-4xl font-extrabold uppercase leading-[0.9] tracking-[-0.04em] transition-colors [overflow-wrap:anywhere] group-hover:text-accent md:text-7xl">
                {next.title}
              </span>
              <span
                aria-hidden
                className="text-4xl transition-transform duration-500 group-hover:translate-x-2 md:text-7xl"
              >
                →
              </span>
            </div>
          </Link>
        )}
      </div>

      <ContactCta lang={lang} />
    </>
  );
}
