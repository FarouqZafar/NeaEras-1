"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import type { Service } from "@/data/services";
import type { serviceExtras as ServiceExtras } from "@/data/serviceCards";
import { href, type Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";

export default function Services({
  lang,
  t,
  services,
  extras: serviceExtras,
  projects,
}: {
  lang: Lang;
  t: Dict["servicesSection"];
  size?: string;
  services: Service[];
  extras: typeof ServiceExtras;
  projects: Record<string, { name: string; cover: string | null; link: string }>;
  viewLabel?: string;
}) {
  // Click any service row to expand its capabilities and related projects cleanly.
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <section id="services" className="bg-white text-[#111111]">
      <div className="mx-auto max-w-[960px] px-6 py-24 md:px-10 md:py-36">
        <ScrollReveal>
          <p className="text-[15px] font-normal tracking-[-0.01em] text-[#111111] md:text-[16px]">
            {t.small}
          </p>
        </ScrollReveal>

        <div className="mt-10 md:mt-14">
          {services.map((service, i) => {
            const extra = serviceExtras[service.slug];
            const isOpen = openSlug === service.slug;
            const picks = extra.projects
              .filter((p) => projects[p.slug])
              .map((p) => ({ ...projects[p.slug], slug: p.slug }));

            return (
              <ScrollReveal key={service.slug} delay={i * 0.05}>
                <div
                  className={clsx(
                    "border-b border-black/[0.06] transition-colors",
                    i === 0 && "border-t border-black/[0.06]"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`service-panel-${service.slug}`}
                    onClick={() => setOpenSlug(isOpen ? null : service.slug)}
                    className="group flex w-full flex-col gap-2 py-6 text-left transition-opacity md:grid md:grid-cols-[1.05fr_1fr_auto] md:items-center md:gap-8 md:py-7"
                  >
                    <span className="font-sans text-[26px] font-normal leading-tight tracking-[-0.025em] text-[#111111] transition-transform duration-300 group-hover:translate-x-1 sm:text-[32px] md:text-[36px]">
                      {service.title}
                    </span>

                    <span className="text-[15px] font-normal leading-snug text-[#9A9A9A] transition-colors duration-300 group-hover:text-[#555555] md:text-[16px]">
                      {extra.lead}
                    </span>

                    <span
                      aria-hidden="true"
                      className={clsx(
                        "hidden h-8 w-8 shrink-0 items-center justify-center rounded-full text-[20px] font-light text-[#9A9A9A] transition-all duration-300 group-hover:bg-[#F2F2F2] group-hover:text-[#111111] md:inline-flex",
                        isOpen && "rotate-45 bg-[#111111] text-white group-hover:bg-[#111111] group-hover:text-white"
                      )}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`service-panel-${service.slug}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-10 pt-2">
                          {/* Service description + link to dedicated page */}
                          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                            <p className="max-w-2xl text-[15px] leading-[1.6] text-[#666666] md:text-[16px]">
                              {service.tagline} {service.description}
                            </p>
                            <Link
                              href={href(lang, `/services/${service.slug}`)}
                              className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[#111111] transition-opacity hover:opacity-65"
                            >
                              <span>{service.title}</span>
                              <span
                                aria-hidden="true"
                                className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              >
                                ↗
                              </span>
                            </Link>
                          </div>

                          {/* Sub-capability cards */}
                          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                            {extra.cards.map((card) => (
                              <Link
                                key={card.title}
                                href={href(lang, `/services/${service.slug}`)}
                                className="group flex flex-col rounded-[8px] bg-[#F7F7F7] p-5 transition-colors duration-200 hover:bg-[#EFEFEF]"
                              >
                                <h4 className="text-[15px] font-medium tracking-[-0.01em] text-[#111111]">
                                  {card.title}
                                </h4>
                                <p className="mt-2 text-[14px] leading-[1.55] text-[#7A7A7A]">
                                  {card.text}
                                </p>
                                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-[13px] font-medium text-[#111111]">
                                  <span>{t.learnMore}</span>
                                  <span
                                    aria-hidden="true"
                                    className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                                  >
                                    →
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>

                          {/* Related projects */}
                          {picks.length > 0 && (
                            <div className="mt-6 flex flex-wrap items-center gap-2 pt-2">
                              <span className="mr-1.5 text-[13px] font-normal text-[#9A9A9A]">
                                {t.projects}
                              </span>
                              {picks.map((p) => (
                                <Link
                                  key={p.slug}
                                  href={p.link}
                                  className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[13px] text-[#111111] transition-colors duration-200 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                                >
                                  {p.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom pill CTA matching reference */}
        <ScrollReveal delay={0.15}>
          <Link
            href={href(lang, `/services/${services[0].slug}`)}
            className="group mt-12 inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] px-6 py-3.5 text-[14px] font-normal text-[#111111] transition-colors duration-300 hover:bg-[#111111] hover:text-white"
          >
            <span>{t.goToServices}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
