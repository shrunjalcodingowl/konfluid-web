import { ArrowRight } from "lucide-react";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export function LubeCta() {
  return (
    <section id="enquiry-cta" className="relative isolate overflow-hidden bg-primary py-20 sm:py-28">
      <div
        className="tech-grid-invert pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(70%_70%_at_50%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-30"
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="oklch(1 0 0 / 0.5)" strokeWidth="1.2">
          <path className="flow-line" d="M-40 210 C 340 130, 640 350, 980 230 S 1360 170, 1520 270" />
        </g>
      </svg>
      <Container className="relative">
        <Reveal className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-primary-foreground/75">
            <span className="h-px w-8 bg-primary-foreground/50" aria-hidden="true" />
            Enquiry
          </p>
          <h2 className="mt-5 text-3xl leading-[1.1] font-semibold text-primary-foreground sm:text-4xl lg:text-[2.75rem]">
            Need a Better Lubrication Solution for Your Process?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            Tell KonFluid about your machinery, lubrication points, grease or oil requirement or
            flow-monitoring need, and the team will work out what fits.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ActionLink href="/contact#enquiry" variant="solidLight" size="lg">
              Discuss Your Application
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            <ActionLink href="/contact" variant="ghostLight" size="lg">
              Contact Us
            </ActionLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
