import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PARTNERS } from "@/lib/site";

export function Ecosystem() {
  return (
    <section id="ecosystem" className="relative overflow-hidden bg-secondary py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_60%_at_15%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Technology & Solution Ecosystem"
            title="Technology That Extends Our Capability"
            description="KonFluid's solution portfolio is supported by the technology brands presented in its company material — each contributing capability to a specific part of the process picture."
          />
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-graphite sm:text-base">
            Working with an established set of manufacturers keeps specifications consistent and
            gives customers a clear line back to the technology behind each component.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <ol className="grid gap-px border border-border bg-border sm:grid-cols-2">
            {PARTNERS.map((partner, index) => (
              <li
                key={partner}
                className="group flex items-baseline gap-4 bg-background px-6 py-5 transition-colors duration-300 hover:bg-card"
              >
                <span className="font-display text-xs font-semibold tracking-widest text-primary/45 transition-colors duration-300 group-hover:text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold text-graphite">{partner}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
