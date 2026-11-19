import Link from "next/link";
import Logo from "./Logo";
import { href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getServices } from "@/data/localized";

export default function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const services = getServices(lang);
  const year = new Date().getFullYear();
  return (
    <footer className="flex min-h-[100svh] flex-col justify-between bg-black px-5 pb-4 pt-24 text-white">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-base md:grid-cols-12">
        <div className="col-span-2 flex flex-col gap-4 md:col-span-5">
          <span>{t.footer.location}</span>
          <a href="mailto:hello@neaeras.com" className="w-fit hover:underline">
            hello@neaeras.com
          </a>
          <span>{t.footer.credit} ©{year}</span>
        </div>

        <div className="flex flex-col gap-4 md:col-span-2">
          <Link href={href(lang, "/work")} className="w-fit hover:underline">{t.nav.work}</Link>
          <Link href={href(lang, "/#services")} className="w-fit hover:underline">{t.nav.services}</Link>
        </div>

        <div className="flex flex-col gap-4 md:col-span-2">
          <Link href={href(lang, "/about")} className="w-fit hover:underline">{t.nav.studio}</Link>
          <Link href={href(lang, "/contact")} className="w-fit hover:underline">{t.nav.contact}</Link>
        </div>

        <div className="col-span-2 flex flex-col gap-4 md:col-span-3">
          {services.map((s) => (
            <Link key={s.slug} href={href(lang, `/services/${s.slug}`)} className="w-fit hover:underline">
              {s.title}
            </Link>
          ))}
        </div>
      </div>

      <Link href={href(lang, "/")} aria-label={t.nav.home} className="mt-24 block">
        <Logo className="block h-auto w-full" />
      </Link>
    </footer>
  );
}
