import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";
import { notFound } from "next/navigation";
import { alternates, isLang, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  if (!isLang(params.lang)) notFound();
  const t = getDict(params.lang).contact;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(params.lang, "/contact"),
  };
}

export default function ContactPage({ params }: { params: { lang: Lang } }) {
  if (!isLang(params.lang)) notFound();
  const dict = getDict(params.lang);
  const t = dict.contact;
  const intro = t.text.charAt(0).toLocaleUpperCase(params.lang) + t.text.slice(1);

  return (
    <div className="bg-white text-[#111111]">
      {/* Editorial Contact Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pb-14 pt-36 md:px-12 md:pb-20 md:pt-48 lg:px-16">
        <ScrollReveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div>
              <div className="text-[14px] text-[#8E8E8E]">{t.label}</div>
              <h1 className="mt-3 font-sans text-[clamp(2.75rem,6vw,5rem)] font-normal leading-[1.04] tracking-[-0.04em] text-[#111111]">
                {t.title}
              </h1>
            </div>

            <p className="max-w-[380px] text-[16px] leading-[1.6] text-[#8E8E8E] lg:pb-2">
              {intro}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Main Split: Studio Info + Project Inquiry Form */}
      <section className="mx-auto max-w-[1440px] px-6 pb-28 md:px-12 md:pb-40 lg:px-16">
        <div className="grid grid-cols-1 gap-12 border-t border-black/[0.08] pt-14 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16 lg:pt-20">
          {/* Left column: Direct contact & studio details */}
          <aside className="flex flex-col gap-8">
            <ScrollReveal>
              <div className="rounded-[12px] bg-[#FAFAFA] p-6 ring-1 ring-black/[0.05] sm:p-7">
                <div className="text-[13px] text-[#8E8E8E]">{t.email}</div>
                <a
                  href="mailto:hello@neaeras.com"
                  className="mt-2 inline-flex items-center gap-2 font-sans text-[22px] font-normal tracking-[-0.02em] text-[#111111] transition-opacity hover:opacity-65 sm:text-[24px]"
                >
                  <span>hello@neaeras.com</span>
                  <span aria-hidden="true" className="text-[16px] text-[#8E8E8E]">
                    ↗
                  </span>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <div className="rounded-[12px] bg-[#FAFAFA] p-6 ring-1 ring-black/[0.05] sm:p-7">
                <div className="text-[13px] text-[#8E8E8E]">{t.studio}</div>
                <p className="mt-2 text-[16px] font-normal text-[#111111]">
                  {t.location}
                </p>
                <p className="mt-1 text-[14px] leading-[1.6] text-[#8E8E8E]">
                  {t.remote}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="rounded-[12px] bg-[#FAFAFA] p-6 ring-1 ring-black/[0.05] sm:p-7">
                <div className="text-[13px] text-[#8E8E8E]">{t.takeOn}</div>
                <ul className="mt-4 space-y-2.5 text-[15px] text-[#333333]">
                  {t.takeOnList.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]/30" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </aside>

          {/* Right column: Clean interactive form card */}
          <ScrollReveal delay={0.08}>
            <div className="rounded-[12px] bg-[#FAFAFA] p-6 ring-1 ring-black/[0.05] sm:p-10 md:p-12">
              <ContactForm t={dict.form} />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
