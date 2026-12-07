import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { PartnersHero } from "@/components/partners/PartnersHero";
import { EcosystemIntro } from "@/components/partners/EcosystemIntro";
import { PartnerShowcase } from "@/components/partners/PartnerShowcase";
import { TechRelationship } from "@/components/partners/TechRelationship";
import { EcosystemMap } from "@/components/partners/EcosystemMap";
import { WhyEcosystem } from "@/components/partners/WhyEcosystem";
import { PartnersCta } from "@/components/partners/PartnersCta";
import { PARTNERS } from "@/lib/partners";

const TITLE = "Technology Partners | KonFluid Engineers";
const DESCRIPTION =
  "Explore the technology brands presented alongside KonFluid flow, pressure, level, lubrication and pneumatic solutions for industrial process plants.";

export const Route = createFileRoute("/partners")({
  component: PartnersPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/partners" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/partners" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          about: PARTNERS.map((partner) => ({ "@type": "Organization", name: partner.name })),
          publisher: {
            "@type": "Organization",
            name: "KonFluid Engineers",
            url: "https://konfluid.in",
            email: "sales@konfluid.in",
            telephone: "+91 9824006300",
          },
        }),
      },
    ],
  }),
});

function PartnersPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PartnersHero />
        <EcosystemIntro />
        <PartnerShowcase />
        <TechRelationship />
        <EcosystemMap />
        <WhyEcosystem />
        <PartnersCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
