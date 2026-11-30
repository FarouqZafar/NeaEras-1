"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { href, isLang, type Lang } from "@/i18n/config";

// This page gets no language from the server, so the texts live here.
const texts: Record<Lang, { text: string; back: string }> = {
  en: { text: "This page is not here.", back: "Back to the home page →" },
  fi: { text: "Tätä sivua ei löydy.", back: "Takaisin etusivulle →" },
  tr: { text: "Bu sayfa burada değil.", back: "Ana sayfaya dön →" },
};

export default function NotFound() {
  const params = useParams<{ lang: string }>();
  const lang: Lang = isLang(params?.lang) ? params.lang : "en";
  const t = texts[lang];

  return (
    <section className="guides flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <h1 className="font-display font-extrabold leading-[0.8] tracking-[-0.05em] text-[40vw] md:text-[28vw]">
        404
      </h1>
      <p className="mt-6 text-xl md:text-2xl">{t.text}</p>
      <Link
        href={href(lang, "/")}
        className="mt-8 rounded-full border border-ink px-6 py-3 text-xs font-medium uppercase tracking-wide transition-colors hover:border-accent hover:bg-accent"
      >
        {t.back}
      </Link>
    </section>
  );
}
