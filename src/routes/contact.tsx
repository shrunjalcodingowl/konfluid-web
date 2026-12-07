import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { ContactHero } from "@/components/contact/ContactHero";
import { DirectContact } from "@/components/contact/DirectContact";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { OfficeLocation } from "@/components/contact/OfficeLocation";
import { HelpAreas } from "@/components/contact/HelpAreas";
import { QuickConnect } from "@/components/contact/QuickConnect";
import { ClosingCta } from "@/components/contact/ClosingCta";

const TITLE = "Contact KonFluid Engineers | Industrial Process Solutions";
const DESCRIPTION =
  "Contact KonFluid Engineers in Ahmedabad, Gujarat for flow measurement, pressure, level, lubrication, filtration and pneumatic process requirements.";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: TITLE,
          description: DESCRIPTION,
          mainEntity: {
            "@type": "Organization",
            name: "KonFluid Engineers",
            url: "https://konfluid.in",
            email: "sales@konfluid.in",
            telephone: "+91 9824006300",
            address: {
              "@type": "PostalAddress",
              streetAddress: "FF-22, Amrapali Axiom, Near Ambli-Bopal Junction",
              addressLocality: "Ahmedabad",
              postalCode: "380058",
              addressRegion: "Gujarat",
              addressCountry: "IN",
            },
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "sales",
              telephone: "+91 9824006300",
              email: "sales@konfluid.in",
              areaServed: "IN",
            },
          },
        }),
      },
    ],
  }),
});

function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <ContactHero />
        <DirectContact />
        <EnquiryForm />
        <OfficeLocation />
        <HelpAreas />
        <QuickConnect />
        <ClosingCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
