"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import type { Service } from "@/data/services";
import type { serviceExtras as ServiceExtras } from "@/data/serviceCards";
import { href, type Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";

export default function Services({
  lang,
  t,
  size,
  services,
  extras: serviceExtras,
  projects,
  viewLabel,
}: {
  lang: Lang;
  t: Dict["servicesSection"];
  size: string;
  services: Service[];
  extras: typeof ServiceExtras;
  projects: Record<string, { name: string; cover: string | null; link: string }>;
  viewLabel: string;
}) {
  const [active, setActive] = useState(0);
  // Which project picture shows in the open tab.
  const [shown, setShown] = useState(0);
  const service = services[active];
  const extra = serviceExtras[service.slug];
  const picks = extra.projects
    .filter((p) => projects[p.slug])
    .map((p) => ({ ...projects[p.slug], slug: p.slug, picture: p.image ?? projects[p.slug].cover }));
  const pick = picks[Math.min(shown, picks.length - 1)];

  return (
    <section id="services">
      <div className="px-5 pb-8 pt-28 md:px-6 md:pb-12 md:pt-44">
        <h3 className="font-display text-xl font-extrabold uppercase tracking-tight md:text-[34px]">
          {t.small}
        </h3>
        <h2
          className={`mt-2 font-display font-extrabold uppercase leading-[0.86] tracking-[-0.04em] md:mt-4 ${size}`}
        >
          {t.big[0]}
          <br />
          {t.big[1]}
        </h2>
      </div>

      <div className="bg-black px-5 py-16 text-white md:px-6 md:py-24">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.02em] md:text-[50px]">
            {t.heading}
          </h2>
          <span aria-hidden className="text-3xl text-accent">
            ✳
          </span>
        </div>

        <div role="tablist" aria-label={t.heading} className="mt-8 flex flex-wrap gap-3">
          {services.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              role="tab"
              id={`service-tab-${s.slug}`}
              aria-selected={i === active}
              aria-controls="service-panel"
              onClick={() => {
                setActive(i);
                setShown(0);
              }}
              className={clsx(
                "rounded-full border px-5 py-2.5 text-sm transition-colors",
                i === active
                  ? "border-white bg-white text-black"
                  : "border-white/70 text-white hover:bg-white/10"
              )}
            >
              {serviceExtras[s.slug].short}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={service.slug}
            id="service-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${service.slug}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2">
              <div className="flex flex-col">
                <p className="text-2xl leading-snug md:text-[26px]">{extra.lead}</p>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85">
                  {service.tagline} {service.description}
                </p>
                <Link
                  href={href(lang, `/services/${service.slug}`)}
                  className="mt-10 inline-flex w-fit items-center gap-3 text-sm font-medium hover:underline md:mt-auto"
                >
                  {service.title} <span aria-hidden>→</span>
                </Link>
              </div>
              <div>
                {pick ? (
                  <Link
                    href={pick.link}
                    data-cursor={viewLabel}
                    aria-label={pick.name}
                    className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-smoke"
                  >
                    {picks.map((p, i) =>
                      p.picture ? (
                        <Image
                          key={p.slug}
                          src={p.picture}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className={clsx(
                            "object-cover object-top transition-opacity duration-500",
                            p.slug === pick.slug ? "opacity-100" : "opacity-0"
                          )}
                        />
                      ) : null
                    )}
                  </Link>
                ) : (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-smoke">
                    <div
                      className="absolute inset-0 grid place-items-center font-display text-[8vw] font-extrabold uppercase tracking-tightest text-black md:text-[5vw]"
                      style={{
                        background:
                          "radial-gradient(80% 90% at 20% 20%, #FFC2B0 0%, transparent 70%), #F6E7D3",
                      }}
                    >
                      {extra.short}
                    </div>
                  </div>
                )}
                {picks.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="label mr-1 text-white/60">{t.projects}</span>
                    {picks.map((p, i) => (
                      <button
                        key={p.slug}
                        type="button"
                        aria-pressed={p.slug === pick.slug}
                        onMouseEnter={() => setShown(i)}
                        onFocus={() => setShown(i)}
                        onClick={() => setShown(i)}
                        className={clsx(
                          "rounded-full border px-3.5 py-1.5 text-[13px] transition-colors",
                          p.slug === pick.slug
                            ? "border-accent bg-accent text-black"
                            : "border-white/40 text-white/85 hover:border-white"
                        )}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="no-scrollbar -mx-5 mt-8 flex snap-x gap-4 overflow-x-auto px-5 md:-mx-6 md:px-6">
              {extra.cards.map((c) => (
                <Link
                  key={c.title}
                  href={href(lang, `/services/${service.slug}`)}
                  className="group flex min-h-[230px] w-[78vw] shrink-0 snap-start flex-col rounded-xl bg-white p-6 text-black sm:w-[340px]"
                >
                  <h4 className="font-display text-lg font-extrabold uppercase tracking-tight">
                    {c.title}
                  </h4>
                  <p className="mt-4 text-[15px] leading-relaxed">{c.text}</p>
                  <span className="mt-auto self-end pt-6 text-sm font-medium">
                    {t.learnMore}{" "}
                    <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
