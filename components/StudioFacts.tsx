import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import Row from "./Row";
import { href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProcess, getStats, getTeam } from "@/data/localized";

export default function StudioFacts({ lang }: { lang: Lang }) {
  const t = getDict(lang).facts;
  const stats = getStats(lang);
  const process = getProcess(lang);
  const team = getTeam(lang);
  return (
    <section className="pt-24 md:pt-40">
      <Row label={t.about}>
        <ScrollReveal>
          <p className="max-w-[22ch] text-3xl font-medium leading-[1.08] tracking-[-0.03em] md:max-w-[26ch] md:text-[44px]">
            {t.aboutText}
          </p>
        </ScrollReveal>
      </Row>

      <Row label={t.numbers}>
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

      <Row label={t.how}>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-4">
          {process.map((p) => (
            <ScrollReveal key={p.num}>
              <div className="label text-ink/50">{p.num}</div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
                {p.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </Row>

      <Row label={t.people}>
        <div className="grid gap-10 sm:grid-cols-2">
          {team.map((m) => (
            <ScrollReveal key={m.name}>
              <div className="flex items-center gap-5">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-warm md:h-32 md:w-32">
                  <Image
                    src={m.avatar}
                    alt={m.name}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-2xl font-semibold tracking-tight md:text-3xl">
                    {m.name}
                  </div>
                  <div className="label mt-2 text-ink/60">{m.role}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <Link
          href={href(lang, "/about")}
          className="mt-10 inline-flex rounded-full border border-ink px-6 py-3 text-xs font-medium uppercase tracking-wide transition-colors hover:border-accent hover:bg-accent"
        >
          {t.aboutLink}
        </Link>
      </Row>
    </section>
  );
}
