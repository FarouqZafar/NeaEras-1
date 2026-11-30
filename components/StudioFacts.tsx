import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import { href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProcess, getStats, getTeam } from "@/data/localized";

export default function StudioFacts({ lang }: { lang: Lang }) {
  const t = getDict(lang).facts;
  const stats = getStats(lang);
  const process = getProcess(lang);
  const team = getTeam(lang);
  const aboutLabel = t.aboutLink.replace(/\s*→\s*$/, "");

  return (
    <section className="border-y border-black/[0.06] bg-[#FAFAFA] text-[#111111]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36 lg:px-16">
        {/* About statement */}
        <ScrollReveal>
          <p className="text-[14px] font-normal text-[#8E8E8E] md:text-[15px]">
            {t.about}
          </p>
          <h2 className="mt-4 max-w-[26ch] font-sans text-[clamp(1.85rem,3.6vw,3.15rem)] font-normal leading-[1.18] tracking-[-0.03em] text-[#111111]">
            {t.aboutText}
          </h2>
        </ScrollReveal>

        {/* In numbers — 4 architectural stat cards */}
        <div className="mt-14 md:mt-20">
          <ScrollReveal>
            <p className="mb-5 text-[13px] font-normal text-[#8E8E8E]">
              {t.numbers}
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-[10px] bg-white p-6 ring-1 ring-black/[0.05] md:p-8">
                  <div className="font-sans text-[40px] font-normal leading-none tracking-[-0.04em] text-[#111111] sm:text-[48px] md:text-[56px]">
                    {s.value}
                  </div>
                  <div className="mt-4 text-[14px] font-normal text-[#8E8E8E]">
                    {s.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* How we work — 4-column editorial process */}
        <div className="mt-20 border-t border-black/[0.07] pt-14 md:mt-28 md:pt-20">
          <ScrollReveal>
            <p className="text-[14px] font-normal text-[#8E8E8E] md:text-[15px]">
              {t.how}
            </p>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <ScrollReveal key={p.num} delay={i * 0.07}>
                <div className="flex h-full flex-col">
                  <div className="font-mono text-[12px] text-[#9A9A9A]">{p.num}</div>
                  <div className="mt-3 h-px w-full bg-black/[0.08]" aria-hidden="true" />
                  <h3 className="mt-5 font-sans text-[20px] font-normal tracking-[-0.02em] text-[#111111] md:text-[22px]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#7A7A7A] md:text-[15px]">
                    {p.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Two people — founders portrait cards + studio link */}
        <div className="mt-20 border-t border-black/[0.07] pt-14 md:mt-28 md:pt-20">
          <ScrollReveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-[14px] font-normal text-[#8E8E8E] md:text-[15px]">
                {t.people}
              </p>
              <Link
                href={href(lang, "/about")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#EFEFEF] px-5 py-2.5 text-[14px] font-normal text-[#111111] transition-colors duration-300 hover:bg-[#111111] hover:text-white"
              >
                <span>{aboutLabel}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {team.map((m, i) => (
              <ScrollReveal key={m.name} delay={i * 0.08}>
                <div className="flex items-center gap-5 rounded-[12px] bg-white p-5 ring-1 ring-black/[0.05] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] sm:gap-6 sm:p-6">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[10px] bg-[#F2F2F2] sm:h-24 sm:w-24">
                    <Image
                      src={m.avatar}
                      alt={m.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-sans text-[20px] font-normal tracking-[-0.02em] text-[#111111] sm:text-[22px]">
                      {m.name}
                    </div>
                    <div className="mt-1 text-[14px] text-[#8E8E8E]">{m.role}</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
