import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { FlowHero } from "@/components/flow/FlowHero";
import { FlowOverview } from "@/components/flow/FlowOverview";
import { FlowExplorer } from "@/components/flow/FlowExplorer";
import { FeaturedSolutions } from "@/components/flow/FeaturedSolutions";
import { FlowApplications } from "@/components/flow/FlowApplications";
import { TechnicalFeatures } from "@/components/flow/TechnicalFeatures";
import { WhyFlow } from "@/components/flow/WhyFlow";
import { FlowCta } from "@/components/flow/FlowCta";
import { FLOW_CATEGORIES } from "@/lib/flow";

const TITLE = "Flow Measurement Solutions | KonFluid Engineers";
const DESCRIPTION =
  "Flow meters and indicators from KonFluid Engineers, including rotameters, metal and glass tube meters, sight glass indicators and sealing water flow meters.";

export const Route = createFileRoute("/flow-measurement")({
  component: FlowMeasurementPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/flow-measurement" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/flow-measurement" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          about: FLOW_CATEGORIES.map((category) => ({
            "@type": "Product",
            name: category.name,
            category: "Industrial flow measurement",
          })),
          publisher: {
            "@type": "Organization",
            name: "KonFluid Engineers",
            url: "https://konfluid.in",
            email: "sales@konfluid.in",
            telephone: "+91 9824006300",
            address: {
              "@type": "PostalAddress",
              streetAddress: "FF-22, Amrapali Axiom, Near Ambli-Bopal Junction",
              addressLocality: "Ahmedabad",
              addressRegion: "Gujarat",
              postalCode: "380058",
              addressCountry: "IN",
            },
          },
        }),
      },
    ],
  }),
});

function FlowMeasurementPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <FlowHero />
        <FlowOverview />
        <FlowExplorer />
        <FeaturedSolutions />
        <FlowApplications />
        <TechnicalFeatures />
        <WhyFlow />
        <FlowCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
