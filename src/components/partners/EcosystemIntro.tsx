import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { SOLUTION_AREAS } from "@/lib/partners";

export function EcosystemIntro() {
  return (
    <section id="ecosystem-intro" className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_60%_at_85%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Partner Ecosystem"
            title="A Technology Ecosystem Built Around Industrial Requirements"
            description="KonFluid's portfolio is presented alongside the technology brands shown in its company material, spanning measurement, lubrication, filtration and pneumatic requirements for process plants."
          />
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-graphite sm:text-base">
            Working with an established set of manufacturers keeps specifications consistent, and
            gives customers a clear line back to the technology behind each component supplied.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Documented solution areas">
            {SOLUTION_AREAS.map((area) => (
              <li
                key={area}
                className="rounded-sm border border-border bg-secondary px-3 py-1.5 text-xs font-semibold tracking-wide text-primary uppercase"
              >
                {area}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={140}>
          <NodeGraphic />
        </Reveal>
      </Container>
    </section>
  );
}

/** Restrained technical node diagram: instruments feeding a shared process line. */
function NodeGraphic() {
  return (
    <div className="relative overflow-hidden border border-border bg-secondary p-6 sm:p-10">
      <svg
        viewBox="0 0 480 360"
        className="h-auto w-full"
        role="img"
        aria-label="Diagram of instrument nodes connected to a common process line"
      >
        <g stroke="var(--color-border-strong)" strokeWidth="1" fill="none">
          <path d="M40 300 H440" />
          <path d="M40 60 H440" />
        </g>
        <g fill="none" stroke="var(--color-primary)" strokeWidth="1.6" opacity="0.85">
          <path className="flow-line" d="M40 180 C 140 120, 200 240, 300 180 S 420 140, 440 180" />
        </g>
        <g fill="none" stroke="var(--color-primary)" strokeOpacity="0.35" strokeWidth="1">
          <path d="M110 180 V60" />
          <path d="M200 180 V300" />
          <path d="M290 180 V60" />
          <path d="M380 180 V300" />
        </g>
        {[
          [110, 60],
          [200, 300],
          [290, 60],
          [380, 300],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="16" fill="var(--color-background)" stroke="var(--color-border-strong)" />
            <circle cx={x} cy={y} r="5" fill="var(--color-primary)" />
          </g>
        ))}
        <g>
          <rect
            x="196"
            y="150"
            width="88"
            height="60"
            fill="var(--color-background)"
            stroke="var(--color-primary)"
            strokeWidth="1.4"
          />
          <text
            x="240"
            y="185"
            textAnchor="middle"
            fontSize="13"
            fontWeight="600"
            fill="var(--color-primary)"
            fontFamily="var(--font-sans)"
          >
            Process
          </text>
        </g>
      </svg>
      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        Illustrative representation of instrumentation and components working around a single
        process line.
      </p>
    </div>
  );
}
