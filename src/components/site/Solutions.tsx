import {
  ArrowUpRight,
  Droplets,
  Filter,
  Gauge,
  Activity,
  Waves,
  Wind,
} from "lucide-react";
import { Container, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";

const SOLUTIONS = [
  {
    icon: Waves,
    title: "Flow Measurement",
    description:
      "Variable area, metal tube and sight-glass instruments for verifying liquid and gas flow across process lines.",
  },
  {
    icon: Gauge,
    title: "Pressure & Level",
    description:
      "Transmitters, switches and float-based sensors that keep vessel and line conditions visible and controlled.",
  },
  {
    icon: Droplets,
    title: "Lubrication Solutions",
    description:
      "Automatic and single-point lubricators that deliver measured grease to bearings without manual rounds.",
  },
  {
    icon: Filter,
    title: "Filtration Solutions",
    description:
      "Coalescing and inline filtration that protects instruments, actuators and downstream equipment.",
  },
  {
    icon: Wind,
    title: "Pneumatic Components",
    description:
      "Valves, fittings and air preparation components for reliable automation and actuation circuits.",
  },
  {
    icon: Activity,
    title: "Process Monitoring",
    description:
      "Specialised instrumentation including turbidity and consistency measurement for demanding media.",
  },
] as const;

export function Solutions() {
  return (
    <section id="solutions" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Products & Solutions"
            title="Solutions Built Around Your Process"
            description="Six capability areas covering measurement, protection and control — specified against the medium, duty and environment they will actually work in."
          />
        </Reveal>

        <ul className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((solution, index) => (
            <Reveal as="li" key={solution.title} delay={index * 60} className="bg-background">
              <a
                href="#contact"
                className="group relative flex h-full flex-col p-8 transition-colors duration-300 hover:bg-card lg:p-10"
              >
                <span
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <solution.icon
                  className="h-8 w-8 text-primary transition-transform duration-300 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
                <h3 className="mt-7 text-xl font-semibold text-foreground">{solution.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {solution.description}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                  Explore
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
