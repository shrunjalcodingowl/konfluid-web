import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { IndustriesHero } from "@/components/industries/IndustriesHero";
import { IndustryOverview } from "@/components/industries/IndustryOverview";
import { IndustryExplorer } from "@/components/industries/IndustryExplorer";
import { SolutionMatrix } from "@/components/industries/SolutionMatrix";
import { ProcessRequirements } from "@/components/industries/ProcessRequirements";
import { CrossIndustry } from "@/components/industries/CrossIndustry";
import { WhyUnderstanding } from "@/components/industries/WhyUnderstanding";
import { IndustriesCta } from "@/components/industries/IndustriesCta";
import { INDUSTRIES } from "@/lib/industries";

const TITLE = "Industries We Serve | KonFluid Engineers";
const DESCRIPTION =
  "KonFluid Engineers supports eight industrial sectors with process instrumentation, lubrication, filtration and pneumatic solutions from Ahmedabad, Gujarat.";

export const Route = createFileRoute("/industries")({
  component: IndustriesPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/industries" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          about: INDUSTRIES.map((industry) => ({ "@type": "Thing", name: industry.name })),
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

function IndustriesPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <IndustriesHero />
        <IndustryOverview />
        <IndustryExplorer />
        <SolutionMatrix />
        <ProcessRequirements />
        <CrossIndustry />
        <WhyUnderstanding />
        <IndustriesCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
