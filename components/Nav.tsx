"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import Logo from "./Logo";
import { href, langNames, langs, stripLang, type Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";

export default function Nav({ lang, t }: { lang: Lang; t: Dict["nav"] }) {
  const pathname = stripLang(usePathname());
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { path: "/work", label: t.work, match: "/work" },
    { path: "/#services", label: t.services, match: "/services" },
    { path: "/about", label: t.studio, match: "/about" },
    { path: "/contact", label: t.contact, match: "/contact" },
  ];

  // Close drawer after route navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Subtle backdrop pill on scroll so the top-right trigger stays crisp over video & dark bands.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape and lock body scroll when drawer is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-12 md:py-7 lg:px-16">
          {/* Circular black brand mark (NeaEras N emblem) */}
          <Link
            href={href(lang, "/")}
            aria-label={t.home}
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-white shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-out hover:scale-105"
          >
            <svg
              viewBox="54.5 155 64 64"
              className="h-6 w-6"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                transform="translate(65.726515, 208.122425)"
                d="M 3.453125 1.25 L 3.453125 -41.46875 C 3.453125 -42.300781 3.875 -42.71875 4.71875 -42.71875 L 11.3125 -42.71875 C 11.957031 -42.71875 12.457031 -42.445312 12.8125 -41.90625 L 31.734375 -13.828125 L 31.984375 -14.015625 C 31.628906 -14.765625 31.304688 -15.503906 31.015625 -16.234375 C 30.734375 -16.972656 30.507812 -17.816406 30.34375 -18.765625 C 30.175781 -19.722656 30.09375 -20.898438 30.09375 -22.296875 L 30.09375 -28.96875 C 30.09375 -32.207031 30.5 -34.859375 31.3125 -36.921875 C 32.132812 -38.984375 33.25 -40.566406 34.65625 -41.671875 C 36.070312 -42.785156 37.691406 -43.554688 39.515625 -43.984375 L 39.515625 -1.25 C 39.515625 -0.414062 39.097656 0 38.265625 0 L 31.671875 0 C 31.015625 0 30.507812 -0.269531 30.15625 -0.8125 L 11.25 -28.90625 L 11 -28.71875 C 11.351562 -27.957031 11.671875 -27.207031 11.953125 -26.46875 C 12.234375 -25.738281 12.457031 -24.898438 12.625 -23.953125 C 12.789062 -23.003906 12.875 -21.828125 12.875 -20.421875 L 12.875 -13.765625 C 12.875 -10.515625 12.46875 -7.859375 11.65625 -5.796875 C 10.851562 -3.734375 9.738281 -2.144531 8.3125 -1.03125 C 6.894531 0.0703125 5.273438 0.832031 3.453125 1.25 Z"
              />
            </svg>
          </Link>

          {/* Minimalist staggered menu trigger */}
          <button
            type="button"
            aria-label={open ? t.close : t.menu}
            aria-expanded={open}
            aria-controls="site-menu-drawer"
            onClick={() => setOpen((o) => !o)}
            className={clsx(
              "pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300",
              open
                ? "bg-[#111111] text-white"
                : scrolled
                  ? "bg-white/90 text-[#111111] shadow-[0_2px_14px_rgba(0,0,0,0.08)] backdrop-blur-md hover:bg-white"
                  : "bg-transparent text-[#111111] hover:bg-black/5"
            )}
          >
            <span className="relative flex h-3.5 w-5 flex-col justify-between" aria-hidden="true">
              <span
                className={clsx(
                  "block h-[1.5px] origin-center rounded-full bg-current transition-all duration-300 ease-out",
                  open ? "w-5 translate-y-[6px] rotate-45" : "w-3 self-start"
                )}
              />
              <span
                className={clsx(
                  "block h-[1.5px] w-5 rounded-full bg-current transition-all duration-200 ease-out",
                  open && "scale-x-0 opacity-0"
                )}
              />
              <span
                className={clsx(
                  "block h-[1.5px] origin-center rounded-full bg-current transition-all duration-300 ease-out",
                  open ? "w-5 -translate-y-[6px] -rotate-45" : "w-3 self-end"
                )}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Editorial navigation drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px]"
            />

            <motion.nav
              id="site-menu-drawer"
              key="nav-drawer"
              aria-label={t.main}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-40 flex h-[100svh] w-full max-w-[440px] flex-col justify-between bg-white px-8 pb-10 pt-28 shadow-2xl md:px-12"
            >
              <div>
                <div className="mb-10">
                  <Logo className="h-5 w-auto text-[#111111]" />
                </div>

                <ul className="flex flex-col gap-5">
                  {links.map((l, i) => {
                    const active = pathname.startsWith(l.match);
                    return (
                      <motion.li
                        key={l.path}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + i * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link
                          href={href(lang, l.path)}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={clsx(
                            "group inline-flex items-center gap-3 text-[32px] font-normal leading-tight tracking-[-0.03em] transition-colors md:text-[38px]",
                            active ? "text-[#111111]" : "text-[#111111]/65 hover:text-[#111111]"
                          )}
                        >
                          <span>{l.label}</span>
                          {active && (
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 rounded-full bg-accent"
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-black/10 pt-6">
                <div role="group" aria-label={t.language} className="flex items-center gap-2">
                  {langs.map((l) => (
                    <Link
                      key={l}
                      href={href(l, pathname)}
                      hrefLang={l}
                      lang={l}
                      aria-label={langNames[l]}
                      aria-current={l === lang ? "true" : undefined}
                      onClick={() => setOpen(false)}
                      className={clsx(
                        "rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wider transition-colors",
                        l === lang
                          ? "bg-[#111111] text-white"
                          : "text-[#111111]/60 hover:bg-black/5 hover:text-[#111111]"
                      )}
                    >
                      {l}
                    </Link>
                  ))}
                </div>
                <span className="text-xs text-[#8E8E8E]">Helsinki</span>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
