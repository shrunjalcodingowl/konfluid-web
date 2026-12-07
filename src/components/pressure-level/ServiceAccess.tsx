import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PL_SOLUTIONS } from "@/lib/pressure-level";

const PASVE = PL_SOLUTIONS.find((s) => s.id === "pasve")!;

const POINTS = [
  {
    title: "Service and mounting valve",
    body: "A service and mounting valve for PT, LT and pH sensors.",
  },
  {
    title: "Isolation for DN80 transmitters",
    body: "Acts as an isolation valve for a DN80 pressure transmitter.",
  },
  {
    title: "Worker-safety-oriented design",
    body: "Designed around worker safety and safe disconnection of the sensor.",
  },
  {
    title: "Process continuity",
    body: "Allows service and disconnection without stopping the process or draining the tank.",
  },
] as const;

export function ServiceAccess() {
  return (
    <section id="service" className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Service, Isolation & Process Access"
              title="PASVE Service & Mounting Valve"
              description={PASVE.summary}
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
          </Reveal>

          <Reveal delay={100}>
            <div className="relative overflow-hidden border border-border bg-card">
              <img
                src={PASVE.media}
                alt={PASVE.alt}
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
