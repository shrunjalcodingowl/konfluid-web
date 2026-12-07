import { ArrowRight, Phone } from "lucide-react";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { COMPANY } from "@/lib/site";

export function IndustriesCta() {
  return (
    <section id="industries-cta" className="relative isolate overflow-hidden bg-primary py-20 sm:py-28">
      <div
        className="tech-grid-invert pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(70%_70%_at_50%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-primary-foreground/75">
            <span className="h-px w-8 bg-primary-foreground/50" aria-hidden="true" />
            Get in touch
          </p>
          <h2 className="mt-5 text-3xl leading-[1.1] font-semibold text-primary-foreground sm:text-4xl lg:text-[2.75rem]">
            Let's Talk About Your Industry.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            Tell us about your process requirements and we can work through the solution areas
            relevant to your application.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ActionLink href="/contact" variant="solidLight" size="lg">
              Talk to an Expert
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            <ActionLink href={`tel:${COMPANY.phoneHref}`} variant="ghostLight" size="lg">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {COMPANY.phone}
            </ActionLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
