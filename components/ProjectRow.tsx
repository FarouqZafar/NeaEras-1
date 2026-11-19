"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/projects";

export default function ProjectRow({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="group border-b hairline"
      style={{ ["--accent" as string]: project.color }}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-6 md:px-10 py-8 md:py-10 flex items-center justify-between gap-6 transition-colors"
        data-hover
      >
        <div className="flex items-center gap-6 md:gap-10 min-w-0">
          <span className="font-mono text-xs md:text-sm text-bone/40 w-10 shrink-0">
            {project.num}
          </span>
          <h3
            className="font-display text-3xl md:text-6xl lg:text-7xl tracking-tightest font-semibold truncate transition-colors group-hover:text-[var(--accent)]"
          >
            {project.name}
          </h3>
        </div>
        <div className="hidden md:flex items-center gap-8 shrink-0">
          <span className="text-xs uppercase tracking-widest text-bone/50">
            {project.category}
          </span>
          <span className="text-xs uppercase tracking-widest text-bone/40">
            {project.year}
          </span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl text-bone/60 group-hover:text-[var(--accent)]"
          >
            +
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-10 pb-10 grid gap-8 md:grid-cols-12">
              <p className="md:col-span-7 text-lg md:text-xl text-bone/80 max-w-2xl leading-relaxed">
                {project.description}
              </p>
              <div className="md:col-span-5 flex flex-col gap-6">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-2">
                    Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 border hairline text-bone/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 text-sm uppercase tracking-widest text-[var(--accent)] w-fit border-b border-[var(--accent)] pb-1"
                  >
                    Visit site →
                  </a>
                )}
                <div className="md:hidden flex items-center gap-4 text-[10px] uppercase tracking-widest text-bone/40">
                  <span>{project.category}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
