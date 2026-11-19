import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact — NeaEras",
  description: "Start a project with NeaEras.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Say hello" label="Start a project" size="text-[18vw] md:text-[17vw]">
        tell us what you are building, and when it needs to ship.
      </PageHeader>

      <section className="mt-20 border-t hairline px-5 py-14 md:mt-32 md:px-6 md:py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <aside className="space-y-10 md:col-span-4">
            <div>
              <div className="label mb-3 text-ink/60">Email</div>
              <a
                href="mailto:hello@neaeras.com"
                className="text-2xl font-semibold tracking-tight underline-offset-4 hover:underline md:text-3xl"
              >
                hello@neaeras.com
              </a>
            </div>
            <div>
              <div className="label mb-3 text-ink/60">Studio</div>
              <p className="text-ink/80">
                Helsinki, Finland
                <br />
                Working worldwide — remote-first.
              </p>
            </div>
            <div>
              <div className="label mb-3 text-ink/60">What we take on</div>
              <ul className="space-y-2 text-ink/80">
                <li>Marketing &amp; brand sites</li>
                <li>Mobile apps (iOS / Android)</li>
                <li>Visual identity systems</li>
                <li>Enterprise platforms &amp; AI tooling</li>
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
