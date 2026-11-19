import type { Metadata } from "next";
import ProjectRow from "@/components/ProjectRow";
import ScrollReveal from "@/components/ScrollReveal";
import RevealLine from "@/components/RevealLine";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work — NeaEras",
  description: "Selected projects from the NeaEras studio.",
};

export default function WorkPage() {
  return (
    <>
      <section className="px-6 md:px-10 pt-40 md:pt-48 pb-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-bone/50 mb-8">
            <span className="h-px w-10 bg-gold" />
            <span>Index of Work — {projects.length} projects</span>
          </div>
          <h1 className="font-display font-semibold tracking-tightest leading-[0.88] text-7xl md:text-[12vw] lg:text-[10vw]">
            <RevealLine index={0}>Selected</RevealLine>
            <RevealLine index={1} className="text-gold italic">
              work.
            </RevealLine>
          </h1>
          <p className="mt-10 max-w-xl text-bone/70 text-base md:text-lg leading-relaxed">
            A running log of what we&apos;ve shipped — brands, apps, and
            systems. Tap any row to expand.
          </p>
        </div>
      </section>

      <section className="border-t hairline">
        <div className="mx-auto max-w-[1600px]">
          <div className="hidden md:grid grid-cols-12 px-6 md:px-10 py-4 border-b hairline text-[10px] uppercase tracking-widest text-bone/40">
            <div className="col-span-1">№</div>
            <div className="col-span-5">Project</div>
            <div className="col-span-4">Category</div>
            <div className="col-span-1">Year</div>
            <div className="col-span-1 text-right">More</div>
          </div>
          {projects.map((p) => (
            <ScrollReveal key={p.num}>
              <ProjectRow project={p} />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
