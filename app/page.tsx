import Link from "next/link";
import Image from "next/image";
import Clients from "@/components/Clients";
import ScrollReveal from "@/components/ScrollReveal";
import HeroHeadline from "@/components/HeroHeadline";
import { projects } from "@/data/projects";
import { team } from "@/data/team";
import { services, stats, process } from "@/data/services";

export default function HomePage() {
  const featured = projects.slice(0, 4);

  return (
    <>
      <section className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-10 pt-32">
        <div className="mx-auto max-w-[1600px] w-full">
          <div className="mb-10 flex items-center gap-3 text-[10px] uppercase tracking-widest text-bone/50">
            <span className="h-px w-10 bg-gold" />
            <span>Studio — Est. 2023 · Helsinki</span>
          </div>
          <HeroHeadline />
          <div className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <p className="max-w-xl text-bone/70 text-base md:text-lg leading-relaxed">
              A two-person studio crafting web, mobile, and enterprise products
              for teams who care about the details between the pixels.
            </p>
            <Link
              href="/work"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-widest border-b hairline pb-2 w-fit hover:text-gold hover:border-gold transition-colors"
              data-hover
            >
              See selected work →
            </Link>
          </div>
        </div>
      </section>

      <Clients />

      <section className="px-6 md:px-10 py-24 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12 md:mb-16">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                  (W01) Selected Work
                </div>
                <h2 className="font-display font-semibold tracking-tightest text-5xl md:text-7xl">
                  Recent builds.
                </h2>
              </div>
              <Link
                href="/work"
                className="hidden md:inline-flex items-center gap-3 text-xs uppercase tracking-widest hover:text-gold"
                data-hover
              >
                View all ({projects.length}) →
              </Link>
            </div>
          </ScrollReveal>

          <div className="border-t hairline">
            {featured.map((p) => (
              <ScrollReveal key={p.num}>
                <Link
                  href="/work"
                  className="group flex items-center justify-between gap-6 border-b hairline py-8 md:py-10 transition-colors"
                  style={{ ["--accent" as string]: p.color }}
                  data-hover
                >
                  <div className="flex items-center gap-6 md:gap-10 min-w-0">
                    <span className="font-mono text-xs text-bone/40 w-10 shrink-0">
                      {p.num}
                    </span>
                    <h3 className="font-display font-semibold tracking-tightest text-3xl md:text-5xl lg:text-6xl truncate group-hover:text-[var(--accent)] transition-colors">
                      {p.name}
                    </h3>
                  </div>
                  <div className="hidden md:flex items-center gap-8 shrink-0 text-xs uppercase tracking-widest text-bone/50">
                    <span>{p.category}</span>
                    <span>{p.year}</span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
        <div className="mx-auto max-w-[1600px] grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          {stats.map((s) => (
            <ScrollReveal key={s.label}>
              <div>
                <div className="font-display font-semibold tracking-tightest text-5xl md:text-7xl">
                  {s.value}
                </div>
                <div className="mt-3 text-[10px] uppercase tracking-widest text-bone/50">
                  {s.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
        <div className="mx-auto max-w-[1600px]">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12 md:mb-16">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                  (S) Services
                </div>
                <h2 className="font-display font-semibold tracking-tightest text-5xl md:text-7xl">
                  What we do.
                </h2>
              </div>
            </div>
          </ScrollReveal>

          <div className="border-t hairline">
            {services.map((s) => (
              <ScrollReveal key={s.num}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between gap-6 border-b hairline py-8 md:py-10 transition-colors"
                  data-hover
                >
                  <div className="flex items-center gap-6 md:gap-10 min-w-0">
                    <span className="font-mono text-xs text-bone/40 w-10 shrink-0">
                      {s.num}
                    </span>
                    <h3 className="font-display font-semibold tracking-tightest text-3xl md:text-5xl lg:text-6xl truncate group-hover:text-gold transition-colors">
                      {s.title}
                    </h3>
                  </div>
                  <div className="hidden md:flex items-center gap-8 shrink-0 text-xs uppercase tracking-widest text-bone/50 group-hover:text-gold transition-colors">
                    <span>Read more</span>
                    <span>→</span>
                  </div>
                  <span className="md:hidden text-bone/50 group-hover:text-gold transition-colors">
                    →
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
        <div className="mx-auto max-w-[1600px]">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12 md:mb-16">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                  (P) Process
                </div>
                <h2 className="font-display font-semibold tracking-tightest text-5xl md:text-7xl">
                  How we work.
                </h2>
              </div>
              <p className="hidden md:block max-w-sm text-sm text-bone/60 leading-relaxed pb-3">
                Four steps, no middle layer. Same two people from the first
                call to the last deploy.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-4 gap-px bg-bone/10 border-y hairline">
            {process.map((p) => (
              <ScrollReveal key={p.num} className="bg-ink">
                <div className="p-8 md:p-10 h-full flex flex-col gap-5">
                  <div className="font-display font-semibold tracking-tightest text-5xl md:text-6xl text-bone/25">
                    {p.num}
                  </div>
                  <h3 className="font-display font-semibold tracking-tightest text-2xl md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="text-bone/70 leading-relaxed text-sm">
                    {p.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
        <div className="mx-auto max-w-[1600px]">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12 md:mb-16">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                  (T) Team
                </div>
                <h2 className="font-display font-semibold tracking-tightest text-5xl md:text-7xl">
                  Two people.
                </h2>
              </div>
              <Link
                href="/about"
                className="hidden md:inline-flex items-center gap-3 text-xs uppercase tracking-widest hover:text-gold"
                data-hover
              >
                About the studio →
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-10 md:gap-6">
            {team.map((m) => (
              <ScrollReveal key={m.name}>
                <div className="flex items-center gap-5 md:gap-8">
                  <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border hairline shrink-0">
                    <Image
                      src={m.avatar}
                      alt={m.name}
                      fill
                      sizes="(max-width: 768px) 80px, 112px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-2xl md:text-3xl tracking-tightest">
                      {m.name}
                    </div>
                    <div className="text-xs uppercase tracking-widest text-bone/50 mt-1">
                      {m.role}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-32 md:py-48 border-t hairline">
        <div className="mx-auto max-w-[1600px] text-center">
          <ScrollReveal>
            <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-6">
              (C) Contact
            </div>
            <h2 className="font-display font-semibold tracking-tightest leading-[0.9] text-6xl md:text-9xl lg:text-[10rem]">
              Let&apos;s make
              <br />
              <span className="text-gold italic">something.</span>
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 mt-12 text-xs uppercase tracking-widest border-b hairline pb-2 hover:text-gold hover:border-gold transition-colors"
              data-hover
            >
              Start a project →
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
