import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const POINTS = [
  {
    title: "Diverse process requirements",
    body: "A mill, a coating line and a treatment works ask different things of the same measurement principle. The environment shapes the selection.",
  },
  {
    title: "Broad solution coverage",
    body: "Flow, pressure, level, lubrication, filtration, pneumatics, turbidity and consistency sit within one documented portfolio.",
  },
  {
    title: "Application focused thinking",
    body: "KonFluid focuses on process instruments and lubrication components chosen for the application they serve.",
  },
  {
    title: "Continuing partnership",
    body: "The company's stated intent is to be a reliable and trustworthy partner to the plants and OEMs it supplies.",
  },
];

export function WhyUnderstanding() {
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why It Matters"
            title="Industry Understanding Changes the Specification"
            description="Selecting an instrument is straightforward. Selecting the right one for a specific medium, duty cycle and access constraint is where industry familiarity earns its place."
          />
        </Reveal>

        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2">
          {POINTS.map((point, index) => (
            <Reveal
              key={point.title}
              delay={Math.min(index * 80, 240)}
              className="group relative bg-background p-7 sm:p-9"
            >
              <span
                className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-y-100"
                aria-hidden="true"
              />
              <p className="font-mono text-xs tabular-nums text-primary">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{point.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
