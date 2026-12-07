import { Container } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const CONTINUITY = [
  {
    title: "Process instrumentation",
    description: "Measurement and monitoring hardware for flow, pressure, level and process media.",
  },
  {
    title: "Lubrication & filtration",
    description: "Components that keep equipment protected and running between maintenance rounds.",
  },
  {
    title: "Industrial components",
    description: "Pneumatic and allied components supporting automation and actuation circuits.",
  },
];

export function SinceFlow() {
  return (
    <section id="journey" className="relative isolate overflow-hidden bg-graphite py-20 sm:py-28">
      <div className="tech-grid-invert pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-40 w-full -translate-y-1/2 opacity-40"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="oklch(0.78 0.09 255)" strokeWidth="1.2">
          <path className="flow-line" d="M-40 120 C 320 40, 620 190, 980 110 S 1360 60, 1520 130" />
        </g>
      </svg>

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-primary-foreground/70">
              <span className="h-px w-8 bg-primary-light/70" aria-hidden="true" />
              Our journey
            </p>
            <p className="mt-6 font-display text-[5.5rem] leading-[0.85] font-semibold text-primary-foreground sm:text-[8rem]">
              2015
            </p>
            <h2 className="mt-5 text-2xl font-semibold text-primary-foreground/90 sm:text-3xl">
              Flowing Since 2015
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="max-w-xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              Since 2015, KonFluid Engineers has been building its presence around process
              instrumentation, lubrication and industrial component solutions — steadily widening
              the range of process requirements it can support and the technologies it works with.
            </p>

            {/* Continuity, not a fabricated milestone timeline: three constants of the practice. */}
            <ol className="mt-10 grid gap-px bg-primary-foreground/12 sm:grid-cols-3">
              {CONTINUITY.map((item, index) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={200 + index * 100}
                  className="relative bg-graphite p-6"
                >
                  <span
                    className="block h-2 w-2 rotate-45 border border-primary-light/70"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 text-base font-semibold text-primary-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
