import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { PlHero } from "@/components/pressure-level/PlHero";
import { PlOverview } from "@/components/pressure-level/PlOverview";
import { PlExplorer } from "@/components/pressure-level/PlExplorer";
import { FeaturedPressure } from "@/components/pressure-level/FeaturedPressure";
import { LevelSolution } from "@/components/pressure-level/LevelSolution";
import { ServiceAccess } from "@/components/pressure-level/ServiceAccess";
import { RequirementGuide } from "@/components/pressure-level/RequirementGuide";
import { WhyPressureLevel } from "@/components/pressure-level/WhyPressureLevel";
import { PlCta } from "@/components/pressure-level/PlCta";
import { PL_SOLUTIONS } from "@/lib/pressure-level";

const TITLE = "Pressure & Level Measurement Solutions | KonFluid Engineers";
const DESCRIPTION =
  "Pressure and level solutions from KonFluid Engineers, including flush diaphragm transmitters, level float switches and PASVE service and mounting valves.";

export const Route = createFileRoute("/pressure-level")({
  component: PressureLevelPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/pressure-level" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/pressure-level" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          about: PL_SOLUTIONS.map((solution) => ({
            "@type": "Product",
            name: solution.name,
            category: "Industrial pressure and level instrumentation",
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

function PressureLevelPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PlHero />
        <PlOverview />
        <PlExplorer />
        <FeaturedPressure />
        <LevelSolution />
        <ServiceAccess />
        <RequirementGuide />
        <WhyPressureLevel />
        <PlCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
