import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { LUBE_SOLUTIONS } from "@/lib/lubrication";

const SYSTEMS = LUBE_SOLUTIONS.find((s) => s.id === "grease-systems")!;
const PUMPS = LUBE_SOLUTIONS.find((s) => s.id === "grease-pumps")!;

const CHAIN = [
  { label: "Grease pump", note: "Delivery" },
  { label: "Distribution system", note: "Progressive or dual line" },
  { label: "Lubrication point", note: "Bearing or machine point" },
  { label: "Flow monitoring", note: "Grease flow meter" },
] as const;

const GROUPS = [
  {
    heading: "Distribution systems",
    items: ["Progressive Grease Lubrication", "Dual Line Grease Lubrication"],
  },
  { heading: "Delivery & monitoring", items: ["Grease Pumps", "Grease Flow Meters"] },
] as const;

export function GreaseSystems() {
  return (
    <section id="grease-systems" className="relative overflow-hidden bg-secondary py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_25%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden border border-border bg-card">
              <img
                src={SYSTEMS.media}
                alt={SYSTEMS.alt}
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
              eyebrow="Grease Lubrication Systems"
              title={<>Progressive &amp; Dual Line Grease Lubrication</>}
              description={SYSTEMS.summary}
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
              {PUMPS.summary}
            </p>
          </Reveal>
        </div>

        {/* Conceptual relationship only — not a fixed configuration for every product. */}
        <Reveal delay={80}>
          <figure className="relative isolate mt-14 overflow-hidden border border-border bg-graphite p-6 sm:p-9">
            <div
              className="tech-grid-invert pointer-events-none absolute inset-0 opacity-20"
              aria-hidden="true"
            />
            <figcaption className="relative eyebrow text-primary-light">
              How the parts relate
            </figcaption>
            <ol className="relative mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CHAIN.map((step, index) => (
                <li key={step.label} className="border-t border-primary-foreground/20 pt-4">
                  <span className="font-display text-xs font-semibold tracking-widest text-primary-light">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-2 block text-sm font-semibold text-primary-foreground">
                    {step.label}
                  </span>
                  <span className="mt-1 block text-xs text-primary-foreground/60">{step.note}</span>
                </li>
              ))}
            </ol>
            <p className="relative mt-7 border-t border-primary-foreground/15 pt-5 text-xs leading-relaxed text-primary-foreground/60">
              A conceptual view of how grease delivery, distribution and monitoring fit together.
              Actual system arrangements are worked out per application.
            </p>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
