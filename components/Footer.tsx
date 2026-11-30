import Link from "next/link";
import FooterSubscribe from "./FooterSubscribe";
import { href, langNames, langs, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F7F7F7] text-[#111111]">
      <div className="mx-auto flex min-h-[420px] max-w-[1440px] flex-col justify-between px-6 pb-10 pt-20 md:px-12 md:pb-12 md:pt-24 lg:px-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.55fr_1fr_0.9fr_1fr] lg:gap-10">
          {/* Column 1: Stay up to date */}
          <div>
            <h3 className="text-[15px] font-normal text-[#111111]">
              {t.footer.stayTitle}
            </h3>
            <p className="mt-2 max-w-[300px] text-[14px] leading-[1.55] text-[#9A9A9A]">
              {t.footer.stayText}
            </p>
            <FooterSubscribe
              placeholder={t.footer.emailPlaceholder}
              buttonLabel={t.footer.subscribe}
              subscribedLabel={t.footer.subscribed}
            />
          </div>

          {/* Column 2: Studio location */}
          <div>
            <h3 className="text-[15px] font-normal text-[#111111]">
              {t.footer.country}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#9A9A9A]">
              {t.footer.location}
              <br />
              {t.footer.remote}
            </p>
          </div>

          {/* Column 3: Navigation */}
          <nav aria-label={t.nav.main} className="flex flex-col gap-2 text-[15px]">
            <Link
              href={href(lang, "/work")}
              className="w-fit text-[#111111] transition-opacity hover:opacity-60"
            >
              {t.nav.work}
            </Link>
            <Link
              href={href(lang, "/#services")}
              className="w-fit text-[#111111] transition-opacity hover:opacity-60"
            >
              {t.nav.services}
            </Link>
            <Link
              href={href(lang, "/about")}
              className="w-fit text-[#111111] transition-opacity hover:opacity-60"
            >
              {t.nav.studio}
            </Link>
            <Link
              href={href(lang, "/contact")}
              className="w-fit text-[#111111] transition-opacity hover:opacity-60"
            >
              {t.nav.contact}
            </Link>
          </nav>

          {/* Column 4: Direct contact */}
          <div className="flex flex-col gap-2 text-[15px]">
            <a
              href="mailto:hello@neaeras.com"
              className="w-fit text-[#111111] transition-opacity hover:opacity-60"
            >
              hello@neaeras.com
            </a>
            <div className="mt-2 flex items-center gap-3 text-[13px] uppercase text-[#9A9A9A]">
              {langs.map((l) => (
                <Link
                  key={l}
                  href={href(l, "/")}
                  hrefLang={l}
                  lang={l}
                  aria-label={langNames[l]}
                  className={
                    l === lang
                      ? "font-medium text-[#111111]"
                      : "transition-colors hover:text-[#111111]"
                  }
                >
                  {l}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-24 pt-6 text-[13px] text-[#9A9A9A] md:mt-32">
          ©{year} NeaEras
        </div>
      </div>
    </footer>
  );
}
