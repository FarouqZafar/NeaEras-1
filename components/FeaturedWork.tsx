import Link from "next/link";
import Media from "./Media";
import ScrollReveal from "./ScrollReveal";
import { projects } from "@/data/projects";

export default function FeaturedWork() {
  const featured = [projects[3], projects[0], projects[2], projects[5]];

  return (
    <section className="px-5 py-24 md:px-[10%] md:py-32">
      <div className="grid gap-x-4 gap-y-16 md:grid-cols-2 md:gap-y-28">
        {featured.map((p, i) => {
          const wide = i % 3 === 0;
          return (
            <ScrollReveal key={p.slug} className={wide ? "md:col-span-2" : ""}>
              <Link href={`/work/${p.slug}`} data-cursor="View" className="group block">
                <div
                  className={`relative overflow-hidden bg-paper ${
                    wide ? "aspect-[16/10]" : "aspect-[4/5]"
                  }`}
                >
                  <Media
                    project={p}
                    index={wide ? 0 : 1}
                    sizes={wide ? "80vw" : "(max-width: 768px) 100vw, 40vw"}
                  />
                </div>
                <div className="mt-3 text-[11px] font-bold uppercase leading-[1.5] tracking-wide">
                  {p.name}
                  <br />
                  <span className="font-medium">{p.caption}</span>
                </div>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>
      <div className="mt-20 text-center md:mt-28">
        <Link
          href="/work"
          className="inline-flex items-center gap-3 rounded-full border border-ink px-6 py-3 text-xs font-medium uppercase tracking-wide transition-colors hover:border-accent hover:bg-accent"
        >
          See all projects →
        </Link>
      </div>
    </section>
  );
}
