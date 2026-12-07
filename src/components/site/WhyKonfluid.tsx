import { Container, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";

const REASONS = [
  {
    index: "01",
    title: "Reliable",
    description: "Solutions selected for dependable, repeatable process performance in daily operation.",
  },
  {
    index: "02",
    title: "Technical",
    description:
      "Instrumentation and industrial component expertise across a wide range of process requirements.",
  },
  {
    index: "03",
    title: "Long-Term",
    description:
      "A partnership-oriented approach rather than simply supplying individual components once.",
  },
  {
    index: "04",
    title: "Application Focused",
    description:
      "Coverage spanning flow, pressure, level, lubrication, filtration and pneumatic requirements.",
  },
] as const;

export function WhyKonfluid() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(60%_60%_at_20%_50%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Why KonFluid"
            title="Engineering judgement, not just part numbers"
            description="Every requirement starts with the application: what is being measured, what the medium does, and what the plant needs the component to survive."
          />
          <div className="mt-10 border-l-2 border-primary pl-6">
            <p className="text-sm leading-relaxed text-graphite sm:text-base">
              The result is a specification you can defend in a design review and maintain in a
              running plant.
            </p>
          </div>
        </Reveal>

        <ul className="grid gap-px bg-border sm:grid-cols-2">
          {REASONS.map((reason, index) => (
            <Reveal
              as="li"
              key={reason.title}
              delay={index * 90}
              className="group relative bg-background p-8 transition-colors duration-300 hover:bg-secondary/60"
            >
              <span
                className="absolute top-0 left-0 h-[2.5px] w-full origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
              <span className="font-display text-sm font-semibold tracking-widest text-primary/40 transition-colors duration-300 group-hover:text-primary">
                {reason.index}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-foreground">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
