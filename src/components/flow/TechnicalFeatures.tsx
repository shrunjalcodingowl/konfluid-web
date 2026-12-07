import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { FLOW_CATEGORIES, FLOW_FEATURES } from "@/lib/flow";

const nameOf = (id: string) => FLOW_CATEGORIES.find((c) => c.id === id)?.shortName ?? id;

export function TechnicalFeatures() {
  return (
    <section className="relative isolate overflow-hidden bg-graphite py-20 sm:py-28">
      <div className="tech-grid-invert pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_55%_at_25%_25%,oklch(0.6_0.14_255/0.24)_0%,transparent_72%)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Technical Options"
            title="Options Listed Where They Apply"
            description="Flow measurement options documented across the KonFluid portfolio, each shown with the categories that carry it. Not every option is available on every product."
          />
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden border border-primary-foreground/12 bg-primary-foreground/12 sm:grid-cols-2 lg:grid-cols-3">
          {FLOW_FEATURES.map((feature, index) => (
            <li key={feature.label} className="bg-graphite">
              <Reveal delay={index * 45} className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[1.02rem] font-semibold text-primary-foreground">
                    {feature.label}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-2 h-px w-6 shrink-0 bg-primary-light/70"
                  />
                </div>
                <ul className="mt-4 flex flex-1 flex-wrap content-start gap-1.5">
                  {feature.ids.map((id) => (
                    <li
                      key={id}
                      className="rounded-sm border border-primary-foreground/18 px-2.5 py-1 text-[0.7rem] font-semibold tracking-wide text-primary-foreground/70"
                    >
                      {nameOf(id)}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
