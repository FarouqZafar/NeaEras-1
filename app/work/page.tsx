import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import ScrollReveal from "@/components/ScrollReveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work — NeaEras",
  description: "Selected projects from the NeaEras studio.",
};

const shapes = ["aspect-[4/5]", "aspect-[4/3]", "aspect-square"];

export default function WorkPage() {
  return (
    <>
      <PageHeader title="Our work" label="Selected projects">
        brands, apps and systems we have shipped. Open any project to read
        more.
      </PageHeader>
      <section className="guides px-5 pb-24 md:px-6 md:pb-40">
      <div className="mt-16 grid gap-x-4 gap-y-14 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ScrollReveal key={p.slug} className={i % 3 === 1 ? "lg:mt-24" : ""}>
            <Link href={`/work/${p.slug}`} data-cursor="View" className="group block">
              <div
                className={`relative overflow-hidden rounded-lg bg-warm ${shapes[i % 3]}`}
              >
                <Media
                  project={p}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <p className="mt-3 text-[15px] leading-snug">
                <strong>{p.name}</strong> — {p.caption}
              </p>
            </Link>
          </ScrollReveal>
        ))}
      </div>
      </section>
    </>
  );
}
