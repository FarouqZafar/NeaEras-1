import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";
import RevealLine from "@/components/RevealLine";
import { services, process } from "@/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: `${service.title} — NeaEras`,
    description: service.tagline,
  };
}

export default function ServicePage({
  params,
}: {
  params: { slug: string };
}) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const next = services.find((s) => s.slug === service.nextSlug);

  return (
    <>
      <section className="px-6 md:px-10 pt-40 md:pt-48 pb-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-bone/50 mb-8">
            <span className="h-px w-10 bg-gold" />
            <span>
              {service.num} — Services / {service.title}
            </span>
          </div>
          <h1 className="font-display font-semibold tracking-tightest leading-[0.88] text-6xl md:text-[9vw] lg:text-[7.5vw] max-w-6xl">
            {service.title.split(" ").map((word, i) => (
              <RevealLine
                key={i}
                index={i}
                className={i === service.title.split(" ").length - 1 ? "text-gold" : ""}
              >
                {word}
              </RevealLine>
            ))}
          </h1>
          <p className="mt-10 max-w-2xl text-bone/70 text-lg md:text-xl leading-relaxed">
            {service.description}
          </p>
        </div>
      </section>

      <section className="px-6 md:px-10 py-20 md:py-28 border-t hairline">
        <div className="mx-auto max-w-[1600px] grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <ScrollReveal>
              <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                (01) What you get
              </div>
              <h2 className="font-display font-semibold tracking-tightest text-4xl md:text-5xl">
                Deliverables.
              </h2>
            </ScrollReveal>
          </div>
          <div className="md:col-span-8">
            <ul className="divide-y hairline border-y hairline">
              {service.deliverables.map((d) => (
                <ScrollReveal key={d}>
                  <li className="py-5 md:py-6 flex items-start gap-5 text-lg md:text-xl">
                    <span className="text-gold font-mono text-xs mt-2 shrink-0">
                      —
                    </span>
                    <span className="text-bone/90 leading-snug">{d}</span>
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-20 md:py-28 border-t hairline">
        <div className="mx-auto max-w-[1600px] grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <ScrollReveal>
              <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                (02) Where it fits
              </div>
              <h2 className="font-display font-semibold tracking-tightest text-4xl md:text-5xl">
                Good fit if.
              </h2>
            </ScrollReveal>
          </div>
          <div className="md:col-span-8 grid gap-px bg-bone/10">
            {service.whereItFits.map((f) => (
              <ScrollReveal key={f} className="bg-ink">
                <div className="p-6 md:p-8 text-lg md:text-xl text-bone/80 leading-snug">
                  {f}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-20 md:py-28 border-t hairline">
        <div className="mx-auto max-w-[1600px] grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <ScrollReveal>
              <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                (03) What you&apos;ll have
              </div>
              <h2 className="font-display font-semibold tracking-tightest text-4xl md:text-5xl">
                At the end.
              </h2>
            </ScrollReveal>
          </div>
          <div className="md:col-span-8 space-y-6 text-lg md:text-xl text-bone/80 leading-relaxed max-w-2xl">
            {service.whatYoullHave.map((w, i) => (
              <ScrollReveal key={w}>
                <div className="flex items-start gap-5">
                  <span className="font-mono text-xs text-gold mt-2 shrink-0 w-6">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{w}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-20 md:py-28 border-t hairline">
        <div className="mx-auto max-w-[1600px]">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12 md:mb-16">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                  (04) Process
                </div>
                <h2 className="font-display font-semibold tracking-tightest text-5xl md:text-7xl">
                  How we work.
                </h2>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-4 gap-px bg-bone/10 border-y hairline">
            {process.map((p) => (
              <ScrollReveal key={p.num} className="bg-ink">
                <div className="p-8 md:p-10 h-full flex flex-col gap-5">
                  <div className="font-display font-semibold tracking-tightest text-5xl md:text-6xl text-bone/25">
                    {p.num}
                  </div>
                  <h3 className="font-display font-semibold tracking-tightest text-2xl md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="text-bone/70 leading-relaxed text-sm">
                    {p.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-20 md:py-28 border-t hairline">
        <div className="mx-auto max-w-[1600px] grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <ScrollReveal>
              <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                (05) FAQ
              </div>
              <h2 className="font-display font-semibold tracking-tightest text-4xl md:text-5xl">
                Questions.
              </h2>
            </ScrollReveal>
          </div>
          <div className="md:col-span-8 divide-y hairline border-y hairline">
            {service.faq.map((f) => (
              <ScrollReveal key={f.q}>
                <div className="py-8 md:py-10">
                  <h3 className="font-display font-semibold tracking-tightest text-xl md:text-2xl mb-4">
                    {f.q}
                  </h3>
                  <p className="text-bone/70 leading-relaxed max-w-2xl">
                    {f.a}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
        <div className="mx-auto max-w-[1600px] grid gap-12 md:grid-cols-2 items-end">
          <ScrollReveal>
            <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-6">
              (C) Start a project
            </div>
            <h2 className="font-display font-semibold tracking-tightest leading-[0.9] text-5xl md:text-7xl">
              Ready when
              <br />
              <span className="text-gold italic">you are.</span>
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 mt-10 text-xs uppercase tracking-widest border-b hairline pb-2 hover:text-gold hover:border-gold transition-colors"
              data-hover
            >
              Get in touch →
            </Link>
          </ScrollReveal>

          {next && (
            <ScrollReveal>
              <Link
                href={`/services/${next.slug}`}
                className="group block border hairline p-8 md:p-10 hover:border-gold transition-colors"
                data-hover
              >
                <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                  Next service — {next.num}
                </div>
                <h3 className="font-display font-semibold tracking-tightest text-3xl md:text-4xl mb-4 group-hover:text-gold transition-colors">
                  {next.title}
                </h3>
                <p className="text-bone/70 leading-relaxed text-sm max-w-md">
                  {next.tagline}
                </p>
                <div className="mt-6 text-xs uppercase tracking-widest text-bone/50 group-hover:text-gold transition-colors">
                  Read more →
                </div>
              </Link>
            </ScrollReveal>
          )}
        </div>
      </section>
    </>
  );
}
