import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export function ClosingCta() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-gradient py-20 sm:py-24">
      <div className="tech-grid-invert pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-30"
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="oklch(1 0 0 / 0.5)" strokeWidth="1.2">
          <path className="flow-line" d="M-40 180 C 320 100, 620 320, 960 200 S 1350 140, 1520 240" />
        </g>
      </svg>
      <Container className="relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl leading-[1.1] font-semibold text-primary-foreground sm:text-4xl">
            Have a Process Challenge? Let&apos;s Find the Right Solution.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            Describe your application and the KonFluid team will work out what fits.
          </p>
          <div className="mt-9 flex justify-center">
            <ActionLink href="#enquiry" variant="solidLight" size="lg">
              Send Your Enquiry
            </ActionLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
