import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { FiltHero } from "@/components/filtration/FiltHero";
import { FiltOverview } from "@/components/filtration/FiltOverview";
import { FiltExplorer } from "@/components/filtration/FiltExplorer";
import { OilMistSeparation } from "@/components/filtration/OilMistSeparation";
import { CoalescingFiltration } from "@/components/filtration/CoalescingFiltration";
import { FiltGuide } from "@/components/filtration/FiltGuide";
import { WhyFiltration } from "@/components/filtration/WhyFiltration";
import { FiltCta } from "@/components/filtration/FiltCta";
import { FILT_SOLUTIONS } from "@/lib/filtration";

const TITLE = "Filtration Solutions | Industrial Filtration | KonFluid Engineers";
const DESCRIPTION =
  "Industrial filtration from KonFluid Engineers, including oil mist separators with mist removal by 0.01 micron and coalescing filters for liquids or gases.";

export const Route = createFileRoute("/filtration")({
  component: FiltrationPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/filtration" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/filtration" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          about: FILT_SOLUTIONS.map((solution) => ({
            "@type": "Product",
            name: solution.name,
            category: "Industrial filtration solutions",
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

function FiltrationPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <FiltHero />
        <FiltOverview />
        <FiltExplorer />
        <OilMistSeparation />
        <CoalescingFiltration />
        <FiltGuide />
        <WhyFiltration />
        <FiltCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
