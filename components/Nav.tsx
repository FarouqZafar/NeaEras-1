"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Logo from "./Logo";

const links = [
  { href: "/work", label: "Our work", match: "/work" },
  { href: "/#services", label: "How we help", match: "/services" },
  { href: "/about", label: "The studio", match: "/about" },
  { href: "/contact", label: "Get in touch", match: "/contact" },
];

const box = "rounded-[4px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.12)]";
const button =
  "rounded-[2px] border border-black/45 px-2.5 py-1 text-[13px] leading-tight text-black transition-colors hover:bg-black hover:text-white";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the phone menu after a page change.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <Link
        href="/"
        aria-label="NeaEras — home"
        className={clsx(box, "fixed left-4 top-4 z-40 px-3 py-[9px] md:left-5 md:top-5")}
      >
        <Logo className="block h-4 w-auto text-black" />
      </Link>

      <nav
        aria-label="Main"
        className={clsx(box, "fixed right-4 top-4 z-40 p-1 md:right-5 md:top-5")}
      >
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname.startsWith(l.match) ? "page" : undefined}
              className={clsx(button, pathname.startsWith(l.match) && "bg-black !text-white")}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="md:hidden">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpen((o) => !o)}
            className={clsx(button, "block w-full px-4 py-1.5 text-[15px]")}
          >
            {open ? "Close" : "Menu"}
          </button>
          {open && (
            <div id="phone-menu" className="mt-1 flex min-w-[9.5rem] flex-col gap-1">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className={clsx(button, "px-4 py-2 text-[15px]")}>
                  {l.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
