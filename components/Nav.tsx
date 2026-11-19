"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Logo from "./Logo";
import { href, langNames, langs, stripLang, type Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";

const box = "rounded-[4px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.12)]";
const button =
  "rounded-[2px] border border-black/45 px-2.5 py-1 text-[13px] leading-tight text-black transition-colors hover:bg-black hover:text-white";

export default function Nav({ lang, t }: { lang: Lang; t: Dict["nav"] }) {
  // The path without the language part, so "/fi/work" and "/work" match the same link.
  const pathname = stripLang(usePathname());
  const [open, setOpen] = useState(false);

  const links = [
    { path: "/work", label: t.work, match: "/work" },
    { path: "/#services", label: t.services, match: "/services" },
    { path: "/about", label: t.studio, match: "/about" },
    { path: "/contact", label: t.contact, match: "/contact" },
  ];

  // Close the phone menu after a page change.
  useEffect(() => setOpen(false), [pathname]);

  const languages = (
    <div role="group" aria-label={t.language} className="flex items-center gap-1">
      {langs.map((l) => (
        <Link
          key={l}
          href={href(l, pathname)}
          hrefLang={l}
          lang={l}
          aria-label={langNames[l]}
          aria-current={l === lang ? "true" : undefined}
          className={clsx(
            button,
            "border-transparent px-1.5 uppercase",
            l === lang && "bg-black !text-white"
          )}
        >
          {l}
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <Link
        href={href(lang, "/")}
        aria-label={t.home}
        className={clsx(box, "fixed left-4 top-4 z-40 px-3 py-[9px] md:left-5 md:top-5")}
      >
        <Logo className="block h-4 w-auto text-black" />
      </Link>

      <nav
        aria-label={t.main}
        className={clsx(box, "fixed right-4 top-4 z-40 p-1 md:right-5 md:top-5")}
      >
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.path}
              href={href(lang, l.path)}
              aria-current={pathname.startsWith(l.match) ? "page" : undefined}
              className={clsx(button, pathname.startsWith(l.match) && "bg-black !text-white")}
            >
              {l.label}
            </Link>
          ))}
          <span aria-hidden className="mx-1 h-4 w-px bg-black/20" />
          {languages}
        </div>

        <div className="md:hidden">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpen((o) => !o)}
            className={clsx(button, "block w-full px-4 py-1.5 text-[15px]")}
          >
            {open ? t.close : t.menu}
          </button>
          {open && (
            <div id="phone-menu" className="mt-1 flex min-w-[9.5rem] flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.path}
                  href={href(lang, l.path)}
                  className={clsx(button, "px-4 py-2 text-[15px]")}
                >
                  {l.label}
                </Link>
              ))}
              <div className="flex justify-center py-1">{languages}</div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
