import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import FeaturedWork from "@/components/FeaturedWork";
import ClientPills from "@/components/ClientPills";
import Services from "@/components/Services";
import StudioFacts from "@/components/StudioFacts";
import ContactCta from "@/components/ContactCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <FeaturedWork />
      <ClientPills />
      <Services />
      <StudioFacts />
      <ContactCta />
    </>
  );
}
