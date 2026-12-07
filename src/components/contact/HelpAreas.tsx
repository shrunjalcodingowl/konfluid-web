import { Activity, Droplets, Filter, Gauge, Ruler, Sparkles, Waves, Wind } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const AREAS = [
  { icon: Waves, title: "Flow Measurement", text: "Verifying and monitoring liquid or gas flow on a process line." },
  { icon: Gauge, title: "Pressure", text: "Keeping line and vessel pressure visible to operators and controls." },
  { icon: Ruler, title: "Level", text: "Sensing and indicating contents in tanks, vessels and sumps." },
  { icon: Droplets, title: "Lubrication", text: "Delivering measured lubricant to equipment without manual rounds." },
  { icon: Filter, title: "Filtration", text: "Protecting instruments and downstream equipment from contamination." },
  { icon: Wind, title: "Pneumatics", text: "Actuation, control and air preparation for automated lines." },
  { icon: Sparkles, title: "Turbidity", text: "Measuring clarity where it is an operating parameter." },
  { icon: Activity, title: "Consistency", text: "Measuring stock or slurry condition in demanding media." },
] as const;

export function HelpAreas() {
  return (
    <section id="help" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Enquiry Areas"
            title="How Can We Help?"
            description="Choose the area closest to your requirement so we can understand the application before replying."
          />
        </Reveal>

        <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area, i) => (
            <Reveal key={area.title} delay={(i % 4) * 70}>
              <article className="group flex h-full flex-col gap-3 bg-background p-6 transition-colors duration-300 hover:bg-card">
                <span className="inline-flex h-11 w-11 items-center justify-center border border-border bg-secondary text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
                  <area.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-foreground">{area.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{area.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
