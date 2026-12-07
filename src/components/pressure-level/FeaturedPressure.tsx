import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PL_SOLUTIONS } from "@/lib/pressure-level";

const PRESSURE = PL_SOLUTIONS.find((s) => s.id === "pressure-transmitter")!;

const HEADLINE_SPECS = [
  { value: "±0.05%", label: "Accuracy" },
  { value: "0…1.4 kPa to 100 MPa", label: "Pressure ranges" },
] as const;

const ATTRIBUTES = [
  {
    title: "Durable, low service design",
    body: "Built for continuous duty without routine servicing of the transmitter itself.",
  },
  {
    title: "Modular structure",
    body: "A modular build so the transmitter can be configured around the installation.",
  },
  {
    title: "Wide materials and coatings",
    body: "A wide selection of materials and coatings is available for the transmitter.",
  },
  {
    title: "Individual sensor calibration",
    body: "Each individual sensor is calibrated before it goes into service.",
  },
  {
    title: "Temperature compensation",
    body: "Temperature compensation is applied to each individual sensor.",
  },
  {
    title: "Individual sensor tuning",
    body: "Each individual sensor is tuned as part of the same process.",
  },
] as const;

export function FeaturedPressure() {
  return (
    <section id="pressure" className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Solution"
              title="Pressure Transmitter, Flush Diaphragm"
              description={PRESSURE.summary}
            />

            <dl className="mt-10 grid gap-5 sm:grid-cols-2">
              {HEADLINE_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="border-l-2 border-primary/50 bg-secondary/60 px-5 py-5"
                >
                  <dt className="eyebrow text-primary">{spec.label}</dt>
                  <dd className="mt-3 font-display text-[1.6rem] leading-tight font-semibold text-foreground sm:text-[1.85rem]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="#explorer"
              className="mt-9 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-3"
            >
              Open in the explorer
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden border border-border bg-card">
              <img
                src={PRESSURE.media}
                alt={PRESSURE.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {ATTRIBUTES.map((item, index) => (
            <li key={item.title} className="bg-background">
              <Reveal delay={index * 60} className="h-full">
                <div className="flex h-full flex-col p-6">
                  <h3 className="text-[1.02rem] font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
