import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Row from "@/components/Row";
import ScrollReveal from "@/components/ScrollReveal";
import ContactCta from "@/components/ContactCta";
import { team } from "@/data/team";
import { stats } from "@/data/services";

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
      <PageHeader title="The studio" label="About" size="text-[16vw] md:text-[15vw]">
        a small studio for ambitious work, based in Helsinki.
      </PageHeader>

      <div className="pt-20 md:pt-32">
        <Row label="Who">
          <ScrollReveal>
            <p className="max-w-[26ch] text-3xl font-medium leading-[1.08] tracking-[-0.03em] md:text-[44px]">
              NeaEras is a two-person studio based in Helsinki. We build
              websites, mobile apps, brand identities, and internal systems —
              from one-page marketing sites to 80+ university portals.
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">
              We take on work where design and engineering are the same
              conversation. One of us writes the code; the other shapes how it
              looks and feels. No handoffs. No middle layer.
            </p>
          </ScrollReveal>
        </Row>

        <Row label="In numbers">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {stats.map((s) => (
              <ScrollReveal key={s.label}>
                <div className="font-display text-5xl font-extrabold tracking-tightest md:text-7xl">
                  {s.value}
                </div>
                <div className="label mt-3 text-ink/60">{s.label}</div>
              </ScrollReveal>
            ))}
          </div>
        </Row>

        <Row label="Team">
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2">
            {team.map((m) => (
              <ScrollReveal key={m.name}>
                <div className="relative h-32 w-32 overflow-hidden rounded-full bg-warm md:h-44 md:w-44">
                  <Image
                    src={m.avatar}
                    alt={m.name}
                    fill
                    sizes="176px"
                    className="object-cover"
                  />
                </div>
                <h2 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">
                  {m.name}
                </h2>
                <div className="label mt-2 text-ink/60">{m.role}</div>
                <p className="mt-5 max-w-md leading-relaxed text-ink/70">{m.bio}</p>
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex rounded-full border border-ink px-5 py-2.5 text-xs font-medium uppercase tracking-wide transition-colors hover:border-accent hover:bg-accent"
                >
                  LinkedIn →
                </a>
              </ScrollReveal>
            ))}
          </div>
        </Row>

        <Row label="Tools we reach for">
          <div className="space-y-8">
            {stack.map((g) => (
              <ScrollReveal key={g.group}>
                <h3 className="text-xl font-semibold tracking-tight">{g.group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <span
                      key={i}
                      className="rounded-full border hairline px-4 py-1.5 text-sm text-ink/80"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Row>
      </div>

      <ContactCta />
    </>
  );
}
