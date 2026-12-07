import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ActionLink } from "@/components/site/ActionLink";
import { PL_SOLUTIONS } from "@/lib/pressure-level";

const STAGES = [
  { label: "Process", note: "Line or tank" },
  { label: "Sensing", note: "Pressure & level" },
  { label: "Output", note: "Switch or analog" },
  { label: "Service", note: "Isolate & access" },
] as const;

export function PlOverview() {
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
              title="Pressure and Level Measurement for Industrial Processes"
              description="Pressure and level readings are how a process is monitored and managed day to day. The KonFluid portfolio covers pressure transmitters, level float switches and sensors, and the mounting and service solutions that keep those instruments serviceable in place."
            />

            <dl className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <div className="border-l-2 border-primary/40 pl-4">
                <dt className="eyebrow text-primary">Solution groups</dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-foreground">
                  {PL_SOLUTIONS.length} documented groups
                </dd>
              </div>
              <div className="border-l-2 border-primary/40 pl-4">
                <dt className="eyebrow text-primary">Measurement</dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-foreground">
                  Pressure &amp; level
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
                {STAGES.map((stage, index) => (
                  <li key={stage.label} className="flex items-center gap-4">
                    <span className="font-display text-xs font-semibold tracking-widest text-primary-light">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-primary-foreground/20" aria-hidden="true" />
                    <span className="min-w-0 text-right">
                      <span className="block text-sm font-semibold text-primary-foreground">
                        {stage.label}
                      </span>
                      <span className="block text-xs text-primary-foreground/60">{stage.note}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <figcaption className="relative mt-7 border-t border-primary-foreground/15 pt-5 text-xs leading-relaxed text-primary-foreground/60">
                From process connection through sensing and output to safe instrument service.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
