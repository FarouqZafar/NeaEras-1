"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { href, type Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";

type ClientItem = {
  name: string;
  slug?: string;
  dot: string;
};

const ROW_ONE: ClientItem[] = [
  { name: "Snacky", slug: "snacky", dot: "#F6D21F" },
  { name: "Black Stone", slug: "blackstone", dot: "#111111" },
  { name: "RingLink", slug: "ringlink", dot: "#FF5A36" },
  { name: "Ansari", slug: "ansari-group", dot: "#2A86C7" },
  { name: "Pullokiska", slug: "pullokiska", dot: "#4EA8DE" },
  { name: "Sonia House", slug: "sonia-spa-wellness", dot: "#C9A96E" },
];

const ROW_TWO: ClientItem[] = [
  { name: "Kello & Kellari", slug: "kello-kellari", dot: "#B8862F" },
  { name: "Hilot by Jembrao", slug: "hilot-by-jembrao", dot: "#1D2B4A" },
  { name: "Kellin Kynnet", slug: "kellin-kynnet", dot: "#D4A0B9" },
  { name: "Caveman's Burger", slug: "cavemans-burger", dot: "#E85D3A" },
  { name: "WeControl", slug: "wecontrol", dot: "#F0453F" },
  { name: "Qama", dot: "#8E8E8E" },
];

function ClientChip({ item, lang }: { item: ClientItem; lang: Lang }) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
        style={{ backgroundColor: item.dot }}
      />
      <span>{item.name}</span>
      {item.slug && (
        <span
          aria-hidden="true"
          className="text-[13px] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
        >
          ↗
        </span>
      )}
    </>
  );

  const classes =
    "group inline-flex shrink-0 items-center gap-3 rounded-full border border-black/[0.08] bg-[#FAFAFA] px-6 py-3.5 text-[17px] font-normal tracking-[-0.02em] text-[#111111] transition-all duration-300 hover:border-[#111111] hover:bg-[#111111] hover:text-white md:px-8 md:py-4 md:text-[21px]";

  if (item.slug) {
    return (
      <Link href={href(lang, `/work/${item.slug}`)} className={classes}>
        {inner}
      </Link>
    );
  }

  return <span className={classes}>{inner}</span>;
}

export default function ClientPills({
  lang,
  t,
}: {
  lang: Lang;
  t: Dict["pills"];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle damped counter-drift on scroll for a refined, weightless feel.
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.4 });
  const driftLeft = useTransform(smooth, [0, 1], [28, -28]);
  const driftRight = useTransform(smooth, [0, 1], [-28, 28]);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-y border-black/[0.06] bg-white py-20 text-[#111111] md:py-28"
    >
      {/* Editorial header */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <ScrollReveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-12">
            <span className="shrink-0 text-[14px] font-normal text-[#8E8E8E] md:text-[15px]">
              {t.label}
            </span>
            <p className="max-w-[38ch] font-sans text-[20px] font-normal leading-[1.35] tracking-[-0.025em] text-[#111111] sm:text-[24px] md:text-right md:text-[26px]">
              <span className="text-[#8E8E8E]">{t.label} — </span>
              {t.text}
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Dual-row opposing silky marquee with soft edge fade masks */}
      <div
        className="mt-14 flex flex-col gap-4 md:mt-16 md:gap-5"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        {/* Row 1 — glides gently left */}
        <motion.div style={reduced ? undefined : { x: driftLeft }} className="marquee-group">
          <div className="marquee-track flex w-max gap-3.5 md:gap-4">
            {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
              <ClientChip key={`${item.name}-${idx}`} item={item} lang={lang} />
            ))}
          </div>
        </motion.div>

        {/* Row 2 — glides gently right */}
        <motion.div style={reduced ? undefined : { x: driftRight }} className="marquee-group">
          <div className="marquee-track-reverse flex w-max gap-3.5 md:gap-4">
            {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
              <ClientChip key={`${item.name}-${idx}`} item={item} lang={lang} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
