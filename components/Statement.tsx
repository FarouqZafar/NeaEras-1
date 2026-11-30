import ScrollReveal from "./ScrollReveal";
import type { Dict } from "@/i18n";

export default function Statement({ t }: { t: Dict["statement"] }) {
  return (
    <section className="bg-white text-[#111111]">
      <div className="mx-auto max-w-[820px] px-6 py-24 md:px-10 md:py-36 lg:py-44">
        <ScrollReveal>
          <p className="font-sans text-[24px] font-normal leading-[1.3] tracking-[-0.025em] text-[#111111] sm:text-[30px] md:text-[34px] lg:text-[36px]">
            {t.lead}
          </p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-x-14 gap-y-12 sm:grid-cols-2 md:mt-24 lg:gap-x-20 lg:gap-y-14">
          {t.pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.title} delay={i * 0.08}>
              <h3 className="text-[16px] font-medium leading-snug tracking-[-0.015em] text-[#111111] md:text-[17px]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.55] text-[#8E8E8E] md:text-[16px]">
                {pillar.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
