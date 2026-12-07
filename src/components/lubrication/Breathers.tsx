import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { LUBE_SOLUTIONS } from "@/lib/lubrication";

const BREATHER = LUBE_SOLUTIONS.find((s) => s.id === "breathers")!;

export function Breathers() {
  return (
    <section id="breathers" className="relative overflow-hidden bg-secondary py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_75%_45%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden border border-border bg-card">
              <img
                src={BREATHER.media}
                alt={BREATHER.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Supporting Components"
              title="Desiccant Breathers for Oil Tanks"
              description="Desiccant breathers are part of KonFluid's lubrication and oil management portfolio, fitted to oil tanks as a supporting component alongside lubrication delivery and flow monitoring."
            />
            <ul className="mt-9 flex flex-wrap gap-2">
              {BREATHER.features.map((feature) => (
                <li
                  key={feature}
                  className="rounded-sm border border-border bg-background px-3 py-1.5 text-xs font-semibold text-graphite"
                >
                  {feature}
                </li>
              ))}
            </ul>
            <p className="mt-9 max-w-prose border-l-2 border-primary/40 pl-4 text-sm leading-relaxed text-muted-foreground">
              Selection is handled per application. Share the oil tank details with the KonFluid
              team and the suitable option will be confirmed for your installation.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
