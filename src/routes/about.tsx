import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { SinceFlow } from "@/components/about/SinceFlow";
import { Capabilities } from "@/components/about/Capabilities";
import { Approach } from "@/components/about/Approach";
import { AboutIndustries } from "@/components/about/AboutIndustries";
import { Ecosystem } from "@/components/about/Ecosystem";
import { ConnectCta } from "@/components/about/ConnectCta";

const TITLE = "About KonFluid Engineers | Process Instrumentation & Industrial Solutions";
const DESCRIPTION =
  "KonFluid Engineers, based in Ahmedabad, Gujarat, supplies process instrumentation and lubrication components covering flow, pressure and level measurement, filtration and pneumatic solutions. Flowing since 2015.";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: TITLE,
          description: DESCRIPTION,
          mainEntity: {
            "@type": "Organization",
            name: "KonFluid Engineers",
            url: "https://konfluid.in",
            email: "sales@konfluid.in",
            telephone: "+91 9824006300",
            foundingDate: "2015",
            address: {
              "@type": "PostalAddress",
              streetAddress: "FF-22, Amrapali Axiom, Near Ambli-Bopal Junction",
              addressLocality: "Ahmedabad",
              postalCode: "380058",
              addressRegion: "Gujarat",
              addressCountry: "IN",
            },
          },
        }),
      },
    ],
  }),
});

function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <AboutHero />
        <WhoWeAre />
        <SinceFlow />
        <Capabilities />
        <Approach />
        <AboutIndustries />
        <Ecosystem />
        <ConnectCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
