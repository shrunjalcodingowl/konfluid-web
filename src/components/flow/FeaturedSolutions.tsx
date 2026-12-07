import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { FLOW_CATEGORIES } from "@/lib/flow";

const byId = (id: string) => FLOW_CATEGORIES.find((c) => c.id === id)!;

const FEATURED = byId("variable-area");
const SUPPORTING = [byId("metal-tube"), byId("sight-glass"), byId("lubrication")];
const REMAINING = [byId("glass-tube"), byId("sealing-water")];

export function FeaturedSolutions() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Featured Solutions"
            title="A Closer Look at the Core Formats"
            description="A selection of the flow measurement formats KonFluid represents, with the options documented for each."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Lead editorial panel */}
          <Reveal>
            <article className="group flex h-full flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:border-primary/45 hover:shadow-lift">
              <div className="overflow-hidden bg-muted">
                <img
                  src={FEATURED.media}
                  alt={FEATURED.alt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <p className="eyebrow text-primary">{FEATURED.kicker}</p>
                <h3 className="mt-3 text-2xl font-semibold text-foreground sm:text-[1.7rem]">
                  {FEATURED.name}
                </h3>
                <p className="mt-4 max-w-prose text-[0.95rem] leading-relaxed text-muted-foreground">
                  {FEATURED.summary}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {FEATURED.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-sm border border-border px-3 py-1.5 text-xs font-semibold text-graphite"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#explorer"
                  className="mt-7 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-3"
                >
                  Open in the explorer
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          </Reveal>

          {/* Supporting stack */}
          <div className="grid gap-6">
            {SUPPORTING.map((category, index) => (
              <Reveal key={category.id} delay={80 + index * 80}>
                <article className="group flex h-full gap-5 border border-border bg-card p-4 transition-all duration-300 hover:border-primary/45 hover:shadow-card sm:p-5">
                  <div className="w-24 shrink-0 overflow-hidden bg-muted sm:w-32">
                    <img
                      src={category.media}
                      alt={category.alt}
                      width={1024}
                      height={768}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="text-[1.02rem] font-semibold text-foreground">
                      {category.shortName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {category.summary}
                    </p>
                    <p className="mt-3 text-xs font-semibold tracking-[0.1em] text-primary uppercase">
                      {category.features.slice(0, 3).join(" · ")}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <div className="mt-6 flex flex-col gap-4 border border-border bg-secondary px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-graphite">
              Also in the flow portfolio:{" "}
              <span className="font-semibold">
                {REMAINING.map((c) => c.shortName).join(" and ")}
              </span>
              .
            </p>
            <a
              href="#explorer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
            >
              View all six formats
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
