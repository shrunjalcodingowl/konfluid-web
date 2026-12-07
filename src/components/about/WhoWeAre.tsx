import aboutWho from "@/assets/about-who.jpg";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { COMPANY } from "@/lib/site";

const POINTS = [
  "Instrumentation for flow, pressure, level, turbidity and consistency measurement",
  "Lubrication and filtration components that protect rotating and downstream equipment",
  "Pneumatic components for actuation and air preparation circuits",
];

export function WhoWeAre() {
  return (
    <section id="who-we-are" className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(65%_60%_at_20%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Who We Are"
            title="Built around reliability. Driven by process understanding."
            description="KonFluid Engineers provides process instruments and lubrication components used to measure, monitor, control and protect industrial operations. Work begins with the medium, duty and environment, then moves to hardware suited to the plant requirement."
          />
          <ul className="mt-9 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex gap-3 text-sm text-graphite sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-9 border-l-2 border-primary pl-6 text-sm leading-relaxed text-graphite sm:text-base">
            The breadth of the portfolio exists for one reason: most process problems cross more
            than one discipline, and a single accountable partner keeps the specification coherent.
          </p>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative">
            <span
              className="absolute -top-3 -left-3 z-10 hidden h-16 w-16 border-t-2 border-l-2 border-primary/50 sm:block"
              aria-hidden="true"
            />
            <img
              src={aboutWho}
              alt="Engineer adjusting a flow transmitter beside a pressure gauge on a stainless steel process line"
              width={1200}
              height={1408}
              loading="lazy"
              className="aspect-4/5 w-full object-cover shadow-card"
            />
            <div className="absolute right-0 bottom-0 border-t border-l border-border bg-background px-6 py-5 sm:px-8 sm:py-6">
              <p className="eyebrow text-muted-foreground">Flowing since</p>
              <p className="mt-1 font-display text-4xl leading-none font-semibold text-primary sm:text-5xl">
                {COMPANY.since}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
