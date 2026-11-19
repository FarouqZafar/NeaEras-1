import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import RevealLine from "@/components/RevealLine";

export const metadata: Metadata = {
  title: "Contact — NeaEras",
  description: "Start a project with NeaEras.",
};

export default function ContactPage() {
  return (
    <>
      <section className="px-6 md:px-10 pt-40 md:pt-48 pb-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-bone/50 mb-8">
            <span className="h-px w-10 bg-gold" />
            <span>Contact — Start a project</span>
          </div>
          <h1 className="font-display font-semibold tracking-tightest leading-[0.88] text-7xl md:text-[12vw] lg:text-[10vw]">
            <RevealLine index={0}>Say</RevealLine>
            <RevealLine index={1} className="text-gold italic">
              hello.
            </RevealLine>
          </h1>
        </div>
      </section>

      <section className="px-6 md:px-10 py-16 border-t hairline">
        <div className="mx-auto max-w-[1600px] grid gap-12 md:grid-cols-12">
          <aside className="md:col-span-4 space-y-10">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-3">
                Email
              </div>
              <a
                href="mailto:hello@neaeras.com"
                className="font-display text-2xl md:text-3xl tracking-tightest hover:text-gold"
                data-hover
              >
                hello@neaeras.com
              </a>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-3">
                Studio
              </div>
              <p className="text-bone/80">
                Helsinki, Finland
                <br />
                Working worldwide — remote-first.
              </p>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-bone/40 mb-3">
                What we take on
              </div>
              <ul className="space-y-2 text-bone/70">
                <li>— Marketing & brand sites</li>
                <li>— Mobile apps (iOS / Android)</li>
                <li>— Visual identity systems</li>
                <li>— Enterprise platforms & AI tooling</li>
              </ul>
            </div>
          </aside>

          <div className="md:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
