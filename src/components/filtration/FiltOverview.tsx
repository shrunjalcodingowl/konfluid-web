import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ActionLink } from "@/components/site/ActionLink";
import { FILT_SOLUTIONS } from "@/lib/filtration";

const PILLARS = [
  { label: "Oil mist separation", note: "Lube oil units" },
  { label: "Liquid filtration", note: "Coalescing filters" },
  { label: "Gas filtration", note: "Coalescing filters" },
] as const;

export function FiltOverview() {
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
              title="Filtration Where the Process Needs It"
              description="Filtration supports the wider process system by controlling oil mist on a lube oil unit and separating entrained content from a liquid or gas line. KonFluid covers two documented groups: oil mist separators and coalescing filters."
            />

            <dl className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <div className="border-l-2 border-primary/40 pl-4">
                <dt className="eyebrow text-primary">Solution groups</dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-foreground">
                  {FILT_SOLUTIONS.length} documented groups
                </dd>
              </div>
              <div className="border-l-2 border-primary/40 pl-4">
                <dt className="eyebrow text-primary">Media covered</dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-foreground">
                  Oil, liquid &amp; gas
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
            <figure className="relative isolate overflow-hidden border border-border bg-graphite p-6 sm:p-9">
              <div
                className="tech-grid-invert pointer-events-none absolute inset-0 opacity-20"
                aria-hidden="true"
              />
              <ol className="relative space-y-4">
                {PILLARS.map((pillar, index) => (
                  <li key={pillar.label} className="flex items-center gap-4">
                    <span className="font-display text-xs font-semibold tracking-widest text-primary-light">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-primary-foreground/20" aria-hidden="true" />
                    <span className="min-w-0 text-right">
                      <span className="block text-sm font-semibold text-primary-foreground">
                        {pillar.label}
                      </span>
                      <span className="block text-xs text-primary-foreground/60">{pillar.note}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <figcaption className="relative mt-7 border-t border-primary-foreground/15 pt-5 text-xs leading-relaxed text-primary-foreground/60">
                The documented filtration duties covered by the KonFluid portfolio.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
