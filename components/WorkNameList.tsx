"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export type Item = {
  slug: string;
  name: string;
  category: string;
  year: string;
  cover: string | null;
  color: string;
  link: string;
};

export default function NameList({ items }: { items: Item[] }) {
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);

  return (
    <div
      onMouseMove={(e) => {
        if (box.current) {
          box.current.style.transform = `translate(${e.clientX + 28}px, ${e.clientY - 150}px)`;
        }
      }}
      onMouseLeave={() => setActive(null)}
    >
      <ul className="border-b hairline-light">
        {items.map((p, i) => (
          <li key={p.slug} className="border-t hairline-light">
            <Link
              href={p.link}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 transition-all duration-300 md:grid-cols-[5rem_1fr_auto] md:py-7 ${
                active !== null && active !== i ? "opacity-30" : ""
              } ${active === i ? "text-accent md:pl-6" : ""}`}
            >
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-[clamp(1.1rem,5.6vw,5.5rem)] [hyphens:none] [overflow-wrap:normal] font-extrabold uppercase leading-[0.95] tracking-tightest">
                {p.name}
              </span>
              <span className="label hidden text-right md:block">
                {p.category}
                <br />
                {p.year}
              </span>
              {/* Phone: no mouse, so show a small picture in the row */}
              <span
                className="relative h-14 w-20 overflow-hidden rounded md:hidden"
                style={{ background: p.color }}
              >
                {p.cover && (
                  <Image src={p.cover} alt="" fill sizes="80px" className="object-cover object-top" />
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Picture that follows the mouse */}
      <div
        ref={box}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[4/3] w-[420px] overflow-hidden rounded-xl shadow-2xl transition-opacity duration-300 md:block ${
          active === null ? "opacity-0" : "opacity-100"
        }`}
      >
        {items.map((p, i) => (
          <div
            key={p.slug}
            className={`absolute inset-0 transition-opacity duration-300 ${
              active === i ? "opacity-100" : "opacity-0"
            }`}
            style={{ background: p.color }}
          >
            {p.cover && (
              <Image src={p.cover} alt="" fill sizes="420px" className="object-cover object-top" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
