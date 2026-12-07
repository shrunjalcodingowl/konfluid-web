import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { INDUSTRIES, SOLUTION_AREAS } from "@/lib/industries";

const STAGES = [
  {
    label: "Industries",
    items: INDUSTRIES.map((industry) => industry.name),
  },
  {
    label: "Process requirements",
    items: ["Measure", "Monitor", "Control", "Protect", "Support"],
  },
  {
    label: "KonFluid solution areas",
    items: [...SOLUTION_AREAS],
  },
];

export function CrossIndustry() {
  return (
    <section className="bg-graphite py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Cross-Industry Capability"
            title="Different Industries. Different Requirements. One Partner."
            description="The route from an industrial environment to a specified component runs through the requirement it creates. That path remains consistent across industries."
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden border border-primary-foreground/12 bg-primary-foreground/12 lg:grid-cols-3">
          {STAGES.map((stage, index) => (
            <Reveal
              key={stage.label}
              delay={index * 120}
              className="relative bg-graphite p-7 sm:p-9"
            >
              <p className="eyebrow flex items-center gap-3 text-primary-light">
                <span className="font-mono text-xs tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {stage.label}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {stage.items.map((item) => (
                  <li
                    key={item}
                    className="border border-primary-foreground/18 px-3 py-1.5 text-xs font-semibold tracking-wide text-primary-foreground/80 uppercase transition-colors duration-300 hover:border-primary-light/60 hover:text-primary-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              {index < STAGES.length - 1 ? (
                <span
                  className="pointer-events-none absolute right-5 bottom-5 text-primary-light/50 lg:top-1/2 lg:right-[-9px] lg:bottom-auto lg:-translate-y-1/2"
                  aria-hidden="true"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M3 9h12M11 5l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              ) : null}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
