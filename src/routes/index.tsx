import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Solutions } from "@/components/site/Solutions";
import { Products } from "@/components/site/Products";
import { Industries } from "@/components/site/Industries";
import { WhyKonfluid } from "@/components/site/WhyKonfluid";
import { Partners } from "@/components/site/Partners";
import { ContactCta } from "@/components/site/ContactCta";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";

const TITLE = "KonFluid Engineers | Process Instrumentation & Lubrication Solutions";
const DESCRIPTION =
  "KonFluid Engineers supplies flow, pressure and level instrumentation, lubrication, filtration and pneumatic components for industrial process plants. Based in Ahmedabad, Gujarat.";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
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
        }),
      },
    ],
  }),
});

function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Intro />
        <Solutions />
        <Products />
        <Industries />
        <WhyKonfluid />
        <Partners />
        <ContactCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
