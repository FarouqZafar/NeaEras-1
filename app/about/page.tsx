import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import RevealLine from "@/components/RevealLine";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "About — NeaEras",
  description:
    "NeaEras is a two-person studio building web, mobile, and enterprise products.",
};

const stack = [
  { group: "Frontend", items: ["Next.js", "Astro", "React", "Tailwind", "Framer Motion", "GSAP"] },
  { group: "Mobile", items: ["React Native", "Expo", "TestFlight", "App Store"] },
  { group: "Backend", items: ["Supabase", "PostgreSQL", "Resend", "Zoho Mail"] },
  { group: "Enterprise & AI", items: ["Odoo ERP", "Python", "LangChain", "Llama", "Nomic Embed"] },
  { group: "Tooling", items: ["Vercel", "PostHog", "Git", "TypeScript"] },
];

export default function AboutPage() {
  return (
    <>
      <section className="px-6 md:px-10 pt-40 md:pt-48 pb-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-bone/50 mb-8">
            <span className="h-px w-10 bg-gold" />
            <span>About — The Studio</span>
          </div>
          <h1 className="font-display font-semibold tracking-tightest leading-[0.88] text-6xl md:text-[10vw] lg:text-[8vw] max-w-6xl">
            <RevealLine index={0}>A small studio</RevealLine>
            <RevealLine index={1}>
              <span className="italic">for </span>ambitious
            </RevealLine>
            <RevealLine index={2} className="text-gold">
              work.
            </RevealLine>
          </h1>
        </div>
      </section>

      <section className="px-6 md:px-10 py-20 border-t hairline">
        <div className="mx-auto max-w-[1600px] grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="text-[10px] uppercase tracking-widest text-bone/40">
              (01) Who
            </div>
          </div>
          <div className="md:col-span-8 space-y-6 text-lg md:text-xl text-bone/80 leading-relaxed max-w-3xl">
            <p>
              NeaEras is a two-person studio based in Helsinki. We build websites,
              mobile apps, brand identities, and internal systems — from
              one-page marketing sites to 80+ university portals.
            </p>
            <p>
              We take on work where design and engineering are the same
              conversation. One of us writes the code; the other shapes how it
              looks and feels. No handoffs. No middle layer.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-20 md:py-28 border-t hairline">
        <div className="mx-auto max-w-[1600px]">
          <ScrollReveal>
            <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-10">
              (02) Team
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-px bg-bone/10">
            {team.map((m) => (
              <ScrollReveal key={m.name} className="bg-ink">
                <div className="p-8 md:p-12 h-full flex flex-col gap-6">
                  <div className="flex items-center gap-5">
                    <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border hairline shrink-0">
                      <Image
                        src={m.avatar}
                        alt={m.name}
                        fill
                        sizes="(max-width: 768px) 80px, 96px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-3xl md:text-4xl tracking-tightest">
                        {m.name}
                      </div>
                      <div className="text-xs uppercase tracking-widest text-bone/50 mt-1">
                        {m.role}
                      </div>
                    </div>
                  </div>
                  <p className="text-bone/70 leading-relaxed max-w-md">
                    {m.bio}
                  </p>
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-widest hover:text-gold border-b hairline hover:border-gold pb-1 w-fit"
                    data-hover
                  >
                    LinkedIn →
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-20 md:py-28 border-t hairline">
        <div className="mx-auto max-w-[1600px]">
          <ScrollReveal>
            <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-6">
              (03) Tech Stack
            </div>
            <h2 className="font-display font-semibold tracking-tightest text-5xl md:text-7xl mb-12">
              Tools we reach for.
            </h2>
          </ScrollReveal>
          <div className="grid gap-px bg-bone/10 md:grid-cols-2">
            {stack.map((g) => (
              <ScrollReveal key={g.group} className="bg-ink">
                <div className="p-8 md:p-10">
                  <div className="text-xs uppercase tracking-widest text-bone/50 mb-5">
                    {g.group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((i) => (
                      <span
                        key={i}
                        className="text-sm px-3 py-1 border hairline text-bone/80"
                      >
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
