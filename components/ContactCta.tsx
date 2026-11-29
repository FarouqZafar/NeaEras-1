import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import { href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";

export default function ContactCta({ lang }: { lang: Lang }) {
  const t = getDict(lang).cta;

  return (
    <section className="bg-white text-[#111111]">
      <div className="mx-auto max-w-[1440px] px-6 py-28 md:px-12 md:py-40 lg:px-16 lg:py-48">
        <ScrollReveal>
          <h2 className="max-w-[26ch] font-sans text-[clamp(2rem,4.4vw,3.75rem)] font-normal leading-[1.15] tracking-[-0.03em] text-[#111111]">
            {t.title}{" "}
            <Link
              href={href(lang, "/contact")}
              className="text-[#9E9E9E] transition-colors duration-300 hover:text-[#111111]"
            >
              {t.muted}
            </Link>
          </h2>

          <Link
            href={href(lang, "/contact")}
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] px-6 py-3.5 text-[14px] font-normal text-[#111111] transition-colors duration-300 hover:bg-[#111111] hover:text-white"
          >
            <span>{t.button}</span>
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
