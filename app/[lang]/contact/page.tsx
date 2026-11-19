import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { alternates, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const t = getDict(params.lang).contact;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(params.lang, "/contact"),
  };
}

export default function ContactPage({ params }: { params: { lang: Lang } }) {
  const dict = getDict(params.lang);
  const t = dict.contact;

  return (
    <>
      <PageHeader title={t.title} label={t.label} size={dict.sizes.contact}>
        {t.text}
      </PageHeader>

      <section className="mt-20 border-t hairline px-5 py-14 md:mt-32 md:px-6 md:py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <aside className="space-y-10 md:col-span-4">
            <div>
              <div className="label mb-3 text-ink/60">{t.email}</div>
              <a
                href="mailto:hello@neaeras.com"
                className="text-2xl font-semibold tracking-tight underline-offset-4 hover:underline md:text-3xl"
              >
                hello@neaeras.com
              </a>
            </div>
            <div>
              <div className="label mb-3 text-ink/60">{t.studio}</div>
              <p className="text-ink/80">
                {t.location}
                <br />
                {t.remote}
              </p>
            </div>
            <div>
              <div className="label mb-3 text-ink/60">{t.takeOn}</div>
              <ul className="space-y-2 text-ink/80">
                {t.takeOnList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="md:col-span-8">
            <ContactForm t={dict.form} />
          </div>
        </div>
      </section>
    </>
  );
}
