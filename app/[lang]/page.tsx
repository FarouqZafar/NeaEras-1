import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import FeaturedWork from "@/components/FeaturedWork";
import ClientPills from "@/components/ClientPills";
import Services from "@/components/Services";
import StudioFacts from "@/components/StudioFacts";
import ContactCta from "@/components/ContactCta";
import { notFound } from "next/navigation";
import { href, isLang, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProjects, getServices, getServiceExtras } from "@/data/localized";

export default function HomePage({ params }: { params: { lang: Lang } }) {
  if (!isLang(params.lang)) notFound();
  const { lang } = params;
  const t = getDict(lang);
  // The Services section shows project pictures. Send only what it needs.
  const projectCards = Object.fromEntries(
    getProjects(lang).map((p) => [
      p.slug,
      { name: p.name, cover: p.images[0] ?? null, link: href(lang, `/work/${p.slug}`) },
    ])
  );
  return (
    <>
      <Hero t={t.hero} size={t.sizes.hero} />
      <Statement t={t.statement} />
      <FeaturedWork lang={lang} />
      <ClientPills lang={lang} t={t.pills} />
      <Services
        lang={lang}
        t={t.servicesSection}
        size={t.sizes.services}
        services={getServices(lang)}
        extras={getServiceExtras(lang)}
        projects={projectCards}
        viewLabel={t.featured.view}
      />
      <StudioFacts lang={lang} />
      <ContactCta lang={lang} />
    </>
  );
}
