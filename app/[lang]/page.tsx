import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import FeaturedWork from "@/components/FeaturedWork";
import ClientPills from "@/components/ClientPills";
import Services from "@/components/Services";
import StudioFacts from "@/components/StudioFacts";
import ContactCta from "@/components/ContactCta";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getServices, getServiceExtras } from "@/data/localized";

export default function HomePage({ params }: { params: { lang: Lang } }) {
  const { lang } = params;
  const t = getDict(lang);
  return (
    <>
      <Hero t={t.hero} size={t.sizes.hero} />
      <Statement t={t.statement} />
      <FeaturedWork lang={lang} />
      <ClientPills t={t.pills} />
      <Services
        lang={lang}
        t={t.servicesSection}
        size={t.sizes.services}
        services={getServices(lang)}
        extras={getServiceExtras(lang)}
      />
      <StudioFacts lang={lang} />
      <ContactCta lang={lang} />
    </>
  );
}
