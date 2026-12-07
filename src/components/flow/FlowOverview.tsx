import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ActionLink } from "@/components/site/ActionLink";
import { FLOW_CATEGORIES } from "@/lib/flow";

export function FlowOverview() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_70%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Overview"
              title="Flow Measurement for Diverse Industrial Requirements"
              description="The KonFluid flow portfolio spans variable area, metal tube, glass tube, sight glass, lubrication oil and sealing water formats, allowing the format to follow the duty."
            />

            <dl className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <div className="border-l-2 border-primary/40 pl-4">
                <dt className="eyebrow text-primary">Formats</dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-foreground">
                  {FLOW_CATEGORIES.length} flow measurement formats
                </dd>
              </div>
              <div className="border-l-2 border-primary/40 pl-4">
                <dt className="eyebrow text-primary">Media</dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-foreground">
                  Gases, liquids &amp; oil
                </dd>
              </div>
            </dl>

            <div className="mt-9">
              <ActionLink href="#explorer" variant="outline">
                See the solution explorer
              </ActionLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <FlowDiagram />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** Schematic of a metered line: inlet, indication, measurement, control, signal. */
function FlowDiagram() {
  const stages = ["Process line", "Indication", "Measurement", "Control", "Signal"];

  return (
    <figure className="relative isolate overflow-hidden border border-border bg-graphite p-6 sm:p-9">
      <div className="tech-grid-invert pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_30%,oklch(0.6_0.14_255/0.28)_0%,transparent_72%)]"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 400 90"
        className="relative w-full"
        role="img"
        aria-label="Schematic of a metered process line moving from indication to measurement, control and signal output"
      >
        <rect x="0" y="38" width="400" height="14" fill="oklch(1 0 0 / 6%)" />
        <path
          className="flow-line"
          d="M0 45 H400"
          fill="none"
          stroke="oklch(0.75 0.12 255)"
          strokeWidth="2"
        />
        {[70, 160, 250, 340].map((x) => (
          <g key={x}>
            <rect
              x={x - 16}
              y={22}
              width="32"
              height="46"
              rx="2"
              fill="oklch(0.2 0.02 255)"
              stroke="oklch(0.7 0.11 255 / 60%)"
            />
            <circle cx={x} cy={45} r="6" fill="oklch(0.6 0.14 255 / 55%)" />
          </g>
        ))}
      </svg>

      <ul className="relative mt-7 flex flex-wrap gap-2">
        {stages.map((stage) => (
          <li
            key={stage}
            className="rounded-sm border border-primary-foreground/18 px-3 py-1.5 text-[0.72rem] font-semibold tracking-[0.1em] text-primary-foreground/75 uppercase"
          >
            {stage}
          </li>
        ))}
      </ul>
      <figcaption className="relative mt-5 text-sm leading-relaxed text-primary-foreground/65">
        An illustrative view of where flow instrumentation sits in a process line. Options vary by
        product category.
      </figcaption>
    </figure>
  );
}
