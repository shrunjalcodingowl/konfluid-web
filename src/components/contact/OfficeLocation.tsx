import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ActionLink } from "@/components/site/ActionLink";
import { COMPANY, MAP_DIRECTIONS_URL, MAP_EMBED_URL } from "@/lib/site";

export function OfficeLocation() {
  return (
    <section id="location" className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Location"
            title="Visit Our Office & Warehouse"
            description="KonFluid Engineers operates from Ahmedabad, Gujarat, serving industrial plants and OEMs across India."
          />
        </Reveal>

        <Reveal delay={100} className="mt-12 grid gap-px bg-border lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-6 bg-secondary p-7 sm:p-9">
            <span className="inline-flex h-11 w-11 items-center justify-center border border-border bg-background text-primary">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <address className="text-base leading-relaxed font-semibold text-foreground not-italic">
              {COMPANY.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="space-y-1">
              <a
                href={`tel:${COMPANY.phoneHref}`}
                className="flex min-h-11 items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {COMPANY.phone}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex min-h-11 items-center gap-2.5 text-sm break-all text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {COMPANY.email}
              </a>
            </div>
            <ActionLink
              href={MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="mt-auto w-full sm:w-auto"
            >
              Get Directions
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          </div>

          <div className="min-h-[320px] bg-background lg:min-h-[440px]">
            <iframe
              src={MAP_EMBED_URL}
              title="Map showing KonFluid Engineers at Amrapali Axiom, near Ambli-Bopal Junction, Ahmedabad"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full border-0 grayscale-[0.25] lg:min-h-[440px]"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
