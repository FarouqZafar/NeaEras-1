import Link from "next/link";
import Image from "next/image";
import { href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";

export default function ContactCta({ lang }: { lang: Lang }) {
  const t = getDict(lang).cta;
  return (
    <section className="guides overflow-hidden border-t hairline px-5 py-24 md:px-6 md:py-32">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-5xl font-extrabold leading-[1] tracking-[-0.03em] text-ink/85 md:text-[100px]">
            {t.title}
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-snug text-ink/60">
            {t.text}
          </p>
          <div className="mt-8 flex items-center gap-3">
            <Link
              href={href(lang, "/contact")}
              className="rounded-full border border-ink px-6 py-3.5 text-sm font-medium uppercase tracking-wide transition-colors hover:border-accent hover:bg-accent"
            >
              {t.button}
            </Link>
            <a
              href="mailto:hello@neaeras.com"
              aria-label={t.emailLabel}
              className="grid h-12 w-12 place-items-center rounded-full bg-accent text-lg transition-transform hover:scale-110"
            >
              @
            </a>
            <Link
              href={href(lang, "/work")}
              aria-label={t.workLabel}
              className="grid h-12 w-12 place-items-center rounded-full bg-ink text-lg text-paper transition-transform hover:scale-110"
            >
              ↗
            </Link>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px]">
          <div className="morph absolute inset-0 overflow-hidden bg-warm">
            <Image
              src="/work/sonia-spa-wellness/01.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
