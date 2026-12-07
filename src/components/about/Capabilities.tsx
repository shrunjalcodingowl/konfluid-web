import { useState } from "react";
import { Activity, Droplets, Filter, Gauge, Ruler, Waves, Wind, Sparkles } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  {
    id: "flow",
    icon: Waves,
    title: "Flow Measurement",
    description:
      "Instruments for verifying and monitoring liquid and gas flow across process lines, selected against medium, range and line conditions.",
  },
  {
    id: "pressure",
    icon: Gauge,
    title: "Pressure",
    description:
      "Pressure measurement and switching hardware that keeps line and vessel conditions visible to operators and control systems.",
  },
  {
    id: "level",
    icon: Ruler,
    title: "Level",
    description:
      "Level sensing and indication for tanks and vessels, matched to the media and the accuracy the process requires.",
  },
  {
    id: "lubrication",
    icon: Droplets,
    title: "Lubrication",
    description:
      "Lubrication components that deliver measured lubricant to equipment, reducing dependence on manual rounds.",
  },
  {
    id: "filtration",
    icon: Filter,
    title: "Filtration",
    description:
      "Filtration components that protect instruments, actuators and downstream equipment from contamination.",
  },
  {
    id: "pneumatics",
    icon: Wind,
    title: "Pneumatics",
    description:
      "Pneumatic components for actuation, control and air preparation in automated production environments.",
  },
  {
    id: "turbidity",
    icon: Sparkles,
    title: "Turbidity",
    description:
      "Turbidity measurement for applications where the clarity of the process medium is an operating parameter.",
  },
  {
    id: "consistency",
    icon: Activity,
    title: "Consistency",
    description:
      "Consistency measurement for demanding media where stock or slurry condition drives process quality.",
  },
] as const;

export function Capabilities() {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0].id);
  const active = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];
  const ActiveIcon = active.icon;

  return (
    <section id="what-we-do" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What We Do"
            title="Solutions Across Critical Process Requirements"
            description="Eight capability areas, connected by one approach: specify the instrument or component against the real duty it has to handle."
          />
        </Reveal>

        <Reveal delay={100} className="mt-14 grid gap-px bg-border lg:grid-cols-[0.9fr_1.1fr]">
          <div
            aria-label="KonFluid capability areas"
            className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-1"
          >
            {CAPABILITIES.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "group relative flex min-h-14 items-center gap-3 bg-background px-5 py-4 text-left transition-colors duration-300",
                    selected ? "bg-card text-primary" : "text-graphite hover:text-primary",
                  )}
                >
                  <span
                    className={cn(
                      "absolute inset-y-0 left-0 w-0.5 origin-top bg-primary transition-transform duration-300",
                      selected ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100",
                    )}
                    aria-hidden="true"
                  />
                  <item.icon
                    className={cn(
                      "h-5 w-5 shrink-0 transition-colors duration-300",
                      selected ? "text-primary" : "text-muted-foreground group-hover:text-primary",
                    )}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold">{item.title}</span>
                </button>
              );
            })}
          </div>

          <div
            id="cap-panel"
            aria-live="polite"
            className="relative flex flex-col justify-center bg-background p-8 sm:p-10 lg:p-12"
          >
            <div
              className="tech-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_80%_0%,black,transparent)]"
              aria-hidden="true"
            />
            <div className="relative">
              <span className="inline-flex h-14 w-14 items-center justify-center border border-border bg-secondary text-primary">
                <ActiveIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-8 text-2xl font-semibold text-foreground sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                {active.description}
              </p>
            </div>
            <p className="relative mt-10 text-xs font-semibold tracking-[0.16em] text-primary/70 uppercase">
              {CAPABILITIES.findIndex((c) => c.id === active.id) + 1} / {CAPABILITIES.length}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
