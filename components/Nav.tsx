"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
  { href: "/", label: "Index" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="font-display font-bold tracking-tightest text-xl md:text-2xl"
        >
          NeaEras<span className="text-gold">.</span>
        </Link>
        <nav className="flex items-center gap-5 md:gap-8 text-xs uppercase tracking-widest">
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={clsx(
                  "relative py-1 transition-colors",
                  active ? "text-bone" : "text-bone/60 hover:text-bone"
                )}
              >
                {l.label}
                {active && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
