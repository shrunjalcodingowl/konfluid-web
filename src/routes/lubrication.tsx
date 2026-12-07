import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { LubeHero } from "@/components/lubrication/LubeHero";
import { LubeOverview } from "@/components/lubrication/LubeOverview";
import { LubeExplorer } from "@/components/lubrication/LubeExplorer";
import { AutoGrease } from "@/components/lubrication/AutoGrease";
import { GreaseSystems } from "@/components/lubrication/GreaseSystems";
import { OilFlowMonitoring } from "@/components/lubrication/OilFlowMonitoring";
import { Breathers } from "@/components/lubrication/Breathers";
import { LubeGuide } from "@/components/lubrication/LubeGuide";
import { WhyLubrication } from "@/components/lubrication/WhyLubrication";
import { LubeCta } from "@/components/lubrication/LubeCta";
import { LUBE_SOLUTIONS } from "@/lib/lubrication";

const TITLE = "Lubrication Solutions | Industrial Lubrication Systems | KonFluid Engineers";
const DESCRIPTION =
  "Industrial lubrication solutions from KonFluid Engineers, including automatic grease lubricators, grease systems, flow meters, pumps and desiccant breathers.";

export const Route = createFileRoute("/lubrication")({
  component: LubricationPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/lubrication" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/lubrication" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          about: LUBE_SOLUTIONS.map((solution) => ({
            "@type": "Product",
            name: solution.name,
            category: "Industrial lubrication solutions",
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

function LubricationPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <LubeHero />
        <LubeOverview />
        <LubeExplorer />
        <AutoGrease />
        <GreaseSystems />
        <OilFlowMonitoring />
        <Breathers />
        <LubeGuide />
        <WhyLubrication />
        <LubeCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
