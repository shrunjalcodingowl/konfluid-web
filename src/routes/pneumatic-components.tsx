import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { PneuHero } from "@/components/pneumatic/PneuHero";
import { PneuOverview } from "@/components/pneumatic/PneuOverview";
import { PneuExplorer } from "@/components/pneumatic/PneuExplorer";
import { MotionControl } from "@/components/pneumatic/MotionControl";
import { VacuumSolutions } from "@/components/pneumatic/VacuumSolutions";
import { SpecializedEnvironments } from "@/components/pneumatic/SpecializedEnvironments";
import { PneuGuide } from "@/components/pneumatic/PneuGuide";
import { WhyPneumatic } from "@/components/pneumatic/WhyPneumatic";
import { PneuCta } from "@/components/pneumatic/PneuCta";
import { PNEUMATIC_CATEGORIES } from "@/lib/pneumatic";

const TITLE = "Pneumatic Components | CKD Pneumatic Solutions | KonFluid Engineers";
const DESCRIPTION = "Explore CKD pneumatic components from KonFluid Engineers, including cylinders, valves, vacuum components, electric actuators and specialized categories.";

export const Route = createFileRoute("/pneumatic-components")({
  component: PneumaticComponentsPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/pneumatic-components" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/pneumatic-components" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: TITLE,
        description: DESCRIPTION,
        about: PNEUMATIC_CATEGORIES.map((item) => ({
          "@type": "Product",
          name: item.name,
          category: "CKD pneumatic components",
        })),
        publisher: {
          "@type": "Organization",
          name: "KonFluid Engineers",
          url: "https://konfluid.in",
          email: "sales@konfluid.in",
          telephone: "+91 9824006300",
        },
      }),
    }],
  }),
});

function PneumaticComponentsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PneuHero />
        <PneuOverview />
        <PneuExplorer />
        <MotionControl />
        <VacuumSolutions />
        <SpecializedEnvironments />
        <PneuGuide />
        <WhyPneumatic />
        <PneuCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}