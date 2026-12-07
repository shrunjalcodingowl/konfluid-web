import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PL_SOLUTIONS } from "@/lib/pressure-level";

const LEVEL = PL_SOLUTIONS.find((s) => s.id === "level-float")!;

const GROUPS = [
  { heading: "Mounting", items: ["Tank-top mounted", "Side mounted"] },
  { heading: "Float materials", items: ["SS", "PVC", "Rubber", "Ti"] },
  { heading: "Switching", items: ["High-quality reed switch", "High-temperature version"] },
  { heading: "Output", items: ["Switch output", "Analog output", "Customized models"] },
] as const;

export function LevelSolution() {
  return (
    <section id="level" className="relative overflow-hidden bg-secondary py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_25%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden border border-border bg-card">
              <img
                src={LEVEL.media}
                alt={LEVEL.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <span
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,oklch(0.19_0.009_255.6/0.2),transparent_50%)]"
                aria-hidden="true"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Level Measurement"
              title={<>Level Float Switch &amp; Sensor</>}
              description={LEVEL.summary}
            />

            <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {GROUPS.map((group) => (
                <div key={group.heading}>
                  <dt className="eyebrow text-primary">{group.heading}</dt>
                  <dd>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-sm border border-border bg-background px-3 py-1.5 text-xs font-semibold text-graphite"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-9 max-w-prose border-l-2 border-primary/40 pl-4 text-sm leading-relaxed text-muted-foreground">
              Mounting position, float material, temperature version and output type can be
              combined to suit the installation, and customized models are available.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
