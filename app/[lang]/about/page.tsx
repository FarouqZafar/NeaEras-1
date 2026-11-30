import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import ContactCta from "@/components/ContactCta";
import { notFound } from "next/navigation";
import { alternates, isLang, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getStats, getTeam } from "@/data/localized";

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  if (!isLang(params.lang)) notFound();
  const t = getDict(params.lang);
  return {
    title: t.about.metaTitle,
    description: t.meta.description,
    alternates: alternates(params.lang, "/about"),
  };
}

const stack = [
  { group: "Frontend", items: ["Next.js", "Astro", "React", "Tailwind", "Framer Motion", "GSAP"] },
  { group: "Mobile", items: ["React Native", "Expo", "TestFlight", "App Store"] },
  { group: "Backend", items: ["Supabase", "PostgreSQL", "Resend", "Zoho Mail"] },
  { group: "Enterprise & AI", items: ["Odoo ERP", "Python", "LangChain", "Llama", "Nomic Embed"] },
  { group: "Tooling", items: ["Vercel", "PostHog", "Git", "TypeScript"] },
];

export default function AboutPage({ params }: { params: { lang: Lang } }) {
  if (!isLang(params.lang)) notFound();
  const { lang } = params;
  const dict = getDict(lang);
  const t = dict.about;
  const stats = getStats(lang);
  const team = getTeam(lang);
  const intro = t.text.charAt(0).toLocaleUpperCase(lang) + t.text.slice(1);

  return (
    <div className="bg-white text-[#111111]">
      {/* Editorial Studio Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-36 md:px-12 md:pb-24 md:pt-48 lg:px-16">
        <ScrollReveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div>
              <div className="text-[14px] text-[#8E8E8E]">{t.label}</div>
              <h1 className="mt-3 font-sans text-[clamp(2.75rem,6vw,5.25rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[#111111]">
                {t.title}
              </h1>
            </div>

            <p className="max-w-[380px] text-[16px] leading-[1.6] text-[#8E8E8E] lg:pb-2">
              {intro}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* 01 — Who we are */}
      <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-32 lg:px-16">
        <div className="grid grid-cols-1 gap-8 border-t border-black/[0.08] pt-14 md:grid-cols-[0.3fr_0.7fr] md:gap-12 md:pt-20">
          <ScrollReveal>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] text-[#9A9A9A]">01</span>
              <h2 className="text-[15px] font-medium text-[#111111]">{t.who}</h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <p className="max-w-[30ch] font-sans text-[24px] font-normal leading-[1.28] tracking-[-0.025em] text-[#111111] sm:text-[30px] md:text-[36px]">
              {t.whoLead}
            </p>
            <p className="mt-7 max-w-2xl text-[16px] leading-[1.68] text-[#666666] md:text-[17px]">
              {t.whoText}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 02 — In numbers (subtle tonal architectural band) */}
      <section className="border-y border-black/[0.06] bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-16">
          <ScrollReveal>
            <div className="mb-8 flex items-baseline gap-3">
              <span className="font-mono text-[12px] text-[#9A9A9A]">02</span>
              <h2 className="text-[15px] font-medium text-[#111111]">{t.numbers}</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-[10px] bg-white p-6 ring-1 ring-black/[0.05] md:p-8">
                  <div className="font-sans text-[40px] font-normal leading-none tracking-[-0.04em] text-[#111111] sm:text-[48px] md:text-[56px]">
                    {s.value}
                  </div>
                  <div className="mt-4 text-[14px] text-[#8E8E8E]">{s.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — The founders */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-32 lg:px-16">
        <ScrollReveal>
          <div className="mb-10 flex items-baseline gap-3">
            <span className="font-mono text-[12px] text-[#9A9A9A]">03</span>
            <h2 className="text-[15px] font-medium text-[#111111]">{t.team}</h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {team.map((m, i) => (
            <ScrollReveal key={m.name} delay={i * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-[12px] bg-[#FAFAFA] p-6 ring-1 ring-black/[0.05] transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.05)] sm:p-8 md:p-10">
                <div>
                  <div className="flex items-center gap-5 sm:gap-6">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[10px] bg-[#EAEAEA] sm:h-28 sm:w-28">
                      <Image
                        src={m.avatar}
                        alt={m.name}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-sans text-[24px] font-normal leading-tight tracking-[-0.025em] text-[#111111] sm:text-[28px]">
                        {m.name}
                      </h3>
                      <div className="mt-1 text-[14px] text-[#8E8E8E]">{m.role}</div>
                    </div>
                  </div>

                  <p className="mt-7 text-[15px] leading-[1.65] text-[#555555] md:text-[16px]">
                    {m.bio}
                  </p>
                </div>

                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-[#111111] ring-1 ring-black/[0.08] transition-colors duration-300 hover:bg-[#111111] hover:text-white"
                >
                  <span>LinkedIn</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 04 — Tools we reach for */}
      <section className="mx-auto max-w-[1440px] px-6 pb-16 md:px-12 md:pb-24 lg:px-16">
        <div className="grid grid-cols-1 gap-8 border-t border-black/[0.08] pt-14 md:grid-cols-[0.3fr_0.7fr] md:gap-12 md:pt-20">
          <ScrollReveal>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] text-[#9A9A9A]">04</span>
              <h2 className="text-[15px] font-medium text-[#111111]">{t.tools}</h2>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-black/[0.07] border-b border-t border-black/[0.07]">
            {stack.map((g, gi) => (
              <ScrollReveal key={g.group} delay={gi * 0.05}>
                <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-[0.36fr_0.64fr] sm:items-center">
                  <h3 className="text-[15px] font-medium text-[#111111]">
                    {t.groups[gi] ?? g.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#F5F5F5] px-3.5 py-1.5 text-[13px] text-[#444444]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Unified Pre-Footer Contact CTA */}
      <ContactCta lang={lang} />
    </div>
  );
}
