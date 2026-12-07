import { ArrowRight, MapPin } from "lucide-react";
import { COMPANY } from "@/lib/site";
import { Container, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";

const FOCUS_POINTS = [
  "Process instrumentation for flow, pressure and level",
  "Lubrication and filtration components for rotating equipment",
  "Pneumatic components for automated production lines",
];

export function Intro() {
  return (
    <section id="about" className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_60%_at_70%_0%,black,transparent)]" aria-hidden="true" />
      <Container className="relative grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="About KonFluid"
            title="A long-term engineering partner for process and industrial components"
            description="KonFluid Engineers works with plant, maintenance and project teams to supply process instruments, lubrication systems and industrial components that hold up in daily operation. The focus is straightforward: understand the application first, then specify what genuinely fits it."
          />
          <ul className="mt-9 space-y-3">
            {FOCUS_POINTS.map((point) => (
              <li key={point} className="flex gap-3 text-sm text-graphite sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <a
            href="#solutions"
            className="group mt-9 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
          >
            Discover KonFluid
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="border border-border bg-card p-8 shadow-card sm:p-10">
            <p className="eyebrow text-muted-foreground">Established</p>
            <p className="mt-3 font-display text-6xl leading-none font-semibold text-primary sm:text-7xl">
              {COMPANY.since}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Supplying and supporting process instrumentation and lubrication-related components
              for Indian and international industry.
            </p>

            <div className="mt-8 border-t border-border pt-8">
              <p className="flex items-start gap-3 text-sm leading-relaxed text-graphite">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  Ahmedabad, Gujarat, India
                  <span className="mt-1 block text-muted-foreground">
                    Serving process plants and OEMs across sectors
                  </span>
                </span>
              </p>
            </div>
          </div>
          <div className="absolute -right-3 -bottom-3 -z-10 hidden h-32 w-32 bg-brand-gradient opacity-15 sm:block" aria-hidden="true" />
        </Reveal>
      </Container>
    </section>
  );
}
