import { Activity, Droplets, Gauge, ShieldCheck, Wind } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const REQUIREMENTS = [
  {
    icon: Gauge,
    title: "Measure",
    body: "Flow, pressure and level instrumentation that makes the operating condition of a line or vessel visible.",
  },
  {
    icon: Activity,
    title: "Monitor",
    body: "Specialised measurement such as turbidity and consistency, where the state of the medium is itself a process parameter.",
  },
  {
    icon: Droplets,
    title: "Protect",
    body: "Lubrication components that deliver measured lubricant to equipment instead of relying on manual rounds.",
  },
  {
    icon: Wind,
    title: "Support",
    body: "Pneumatic components for actuation, control and air preparation on automated production lines.",
  },
  {
    icon: ShieldCheck,
    title: "Safeguard",
    body: "Filtration that keeps contamination away from instruments, actuators and downstream equipment.",
  },
];

export function ProcessRequirements() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Process Requirements"
            title="The Requirements Behind the Industries"
            description="Industries differ, but the requirements they bring tend to fall into a handful of recurring categories that the KonFluid portfolio is built around."
          />
        </Reveal>

        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {REQUIREMENTS.map((item, index) => (
            <Reveal
              key={item.title}
              delay={Math.min(index * 70, 280)}
              className="group bg-background p-7 transition-colors duration-300 hover:bg-secondary sm:p-8"
            >
              <item.icon
                className="h-6 w-6 text-primary transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <h3 className="mt-5 text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </Reveal>
          ))}
          <div className="hidden bg-secondary/50 lg:block" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}
