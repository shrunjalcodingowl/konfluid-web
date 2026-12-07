import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { LUBE_SOLUTIONS } from "@/lib/lubrication";

const OIL = LUBE_SOLUTIONS.find((s) => s.id === "oil-flow")!;

const POINTS = [
  {
    title: "Bearing & gearbox lubrication",
    body: "Used for lubrication of bearings and gearboxes, where oil flow needs to be indicated.",
  },
  {
    title: "Paper mills and steel mills",
    body: "Documented for paper mill and steel mill lubrication duties.",
  },
  {
    title: "Multiple tube rotameters with low flow alarm",
    body: "Multiple tube rotameters are available with a low flow alarm on the monitored lines.",
  },
  {
    title: "Oval Gear Flow Meters",
    body: "Oval Gear Flow Meters show correct flow irrespective of temperature. This applies to the Oval Gear type specifically.",
  },
  {
    title: "High pressure oil flow meters",
    body: "High pressure oil flow meters are part of the same lubrication and hydraulic oil range.",
  },
] as const;

export function OilFlowMonitoring() {
  return (
    <section id="oil-flow" className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Oil Flow Monitoring"
              title={<>Lubrication &amp; Hydraulic Oil Flow Meters</>}
              description={OIL.summary}
            />

            <ul className="mt-10 space-y-5">
              {POINTS.map((point, index) => (
                <li key={point.title} className="flex gap-4 border-t border-border pt-5">
                  <span className="font-display text-xs font-semibold tracking-widest text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-[1.02rem] font-semibold text-foreground">
                      {point.title}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                      {point.body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-9 text-sm leading-relaxed text-muted-foreground">
              Related oil and liquid flow instrumentation is covered on the{" "}
              <a
                href="/flow-measurement"
                className="cursor-pointer font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3"
              >
                Flow Measurement
              </a>{" "}
              page.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative overflow-hidden border border-border bg-card">
              <img
                src={OIL.media}
                alt={OIL.alt}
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
        </div>
      </Container>
    </section>
  );
}
