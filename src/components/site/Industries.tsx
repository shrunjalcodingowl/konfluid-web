import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import paper from "@/assets/industry-paper.jpg";
import metal from "@/assets/industry-metal.jpg";
import chemical from "@/assets/industry-chemical.jpg";
import oil from "@/assets/industry-oil.jpg";
import marine from "@/assets/industry-marine.jpg";
import dairy from "@/assets/industry-dairy.jpg";
import coating from "@/assets/industry-coating.jpg";
import water from "@/assets/industry-water.jpg";
import { Container, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const INDUSTRIES = [
  {
    name: "Pulp & Paper",
    image: paper,
    alt: "Paper mill production hall with large paper reels",
    description:
      "Consistency, flow and lubrication support for stock preparation and machine sections running continuously.",
  },
  {
    name: "Metal & Mining",
    image: metal,
    alt: "Heavy metal processing plant with conveyors and machinery",
    description:
      "Dependable instrumentation and automatic lubrication for environments with abrasive dust, heavy loads and strong vibration.",
  },
  {
    name: "Chemical & Fertilizer",
    image: chemical,
    alt: "Chemical and fertilizer plant with reactor vessels and pipework",
    description:
      "Measurement and filtration selected for aggressive media, tight tolerances and process safety requirements.",
  },
  {
    name: "Oil & Energy",
    image: oil,
    alt: "Oil refinery distillation columns illuminated at dusk",
    description:
      "Flow and pressure instrumentation for utility, transfer and auxiliary systems across energy facilities.",
  },
  {
    name: "Marine",
    image: marine,
    alt: "Marine engine room with pumps and pipework",
    description:
      "Compact components that are easier to service in engine rooms and shipboard systems with restricted access.",
  },
  {
    name: "Dairy, Food & Beverage",
    image: dairy,
    alt: "Stainless steel dairy processing plant with hygienic tanks",
    description:
      "Instrumentation selected with hygiene in mind, plus clean utility measurement for regulated production lines.",
  },
  {
    name: "Painting & Coating",
    image: coating,
    alt: "Automated robotic paint and coating line",
    description:
      "Air preparation, filtration and pneumatic components that keep finish quality consistent.",
  },
  {
    name: "Water & Wastewater",
    image: water,
    alt: "Aerial view of a water treatment plant with circular clarifiers",
    description:
      "Flow, level and turbidity monitoring for treatment stages, dosing lines and distribution networks.",
  },
] as const;

export function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section id="industries" className="bg-graphite py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Industries"
            title="Applied across demanding process environments"
            description="From pulp mills to water treatment networks, the requirement is the same: measurement that stays accurate and components that keep running."
          />
        </Reveal>

        {/* Desktop: selector rail + immersive image stage */}
        <Reveal delay={100} className="mt-14 hidden gap-10 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <ul className="flex flex-col border-t border-primary-foreground/12" role="list">
            {INDUSTRIES.map((industry, index) => {
              const isActive = active === index;
              return (
                <li key={industry.name} className="border-b border-primary-foreground/12">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative flex w-full items-center justify-between gap-4 overflow-hidden py-[1.1rem] pr-1 text-left transition-colors duration-300",
                      isActive
                        ? "text-primary-foreground"
                        : "text-primary-foreground/50 hover:text-primary-foreground/85",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute inset-y-0 left-0 w-[2.5px] bg-primary-light transition-transform duration-300 ease-out",
                        isActive ? "scale-y-100" : "scale-y-0",
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        "text-base font-semibold transition-all duration-300 sm:text-lg",
                        isActive ? "translate-x-4" : "group-hover:translate-x-2",
                      )}
                    >
                      {industry.name}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-all duration-300",
                        isActive
                          ? "translate-x-0 text-primary-light opacity-100"
                          : "translate-x-2 opacity-0 group-hover:opacity-40",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Image stage with integrated content panel */}
          <figure className="relative isolate overflow-hidden border border-primary-foreground/12">
            {INDUSTRIES.map((industry, index) => (
              <img
                key={industry.name}
                src={industry.image}
                alt={industry.alt}
                width={1280}
                height={853}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className={cn(
                  "aspect-[16/10] w-full object-cover transition-all duration-700 ease-out",
                  index === 0 ? "relative" : "absolute inset-0 h-full",
                  active === index ? "scale-100 opacity-100" : "scale-[1.03] opacity-0",
                )}
                aria-hidden={active !== index}
              />
            ))}
            {/* Bottom-left content panel, fully contained over the image */}
            <figcaption className="absolute inset-x-0 bottom-0">
              <div className="bg-[linear-gradient(to_top,oklch(0.15_0.02_255/0.94)_0%,oklch(0.15_0.02_255/0.72)_62%,transparent_100%)] px-7 pt-20 pb-7 sm:px-9 sm:pb-9">
                {INDUSTRIES.map((industry, index) => (
                  <div
                    key={industry.name}
                    className={cn(
                      "transition-all duration-500 ease-out",
                      active === index
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none absolute inset-x-7 bottom-7 translate-y-2 opacity-0 sm:inset-x-9 sm:bottom-9",
                    )}
                    aria-hidden={active !== index}
                  >
                    <p className="eyebrow flex items-center gap-3 text-primary-light">
                      <span className="h-px w-6 bg-primary-light/70" aria-hidden="true" />
                      {String(index + 1).padStart(2, "0")} {industry.name}
                    </p>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
                      {industry.description}
                    </p>
                  </div>
                ))}
              </div>
            </figcaption>
          </figure>
        </Reveal>

        {/* Mobile / tablet: stacked expandable cards */}
        <div className="mt-12 flex flex-col gap-4 lg:hidden">
          {INDUSTRIES.map((industry, index) => {
            const isActive = active === index;
            return (
              <Reveal key={industry.name} delay={Math.min(index * 50, 200)}>
                <article
                  className={cn(
                    "relative isolate overflow-hidden border transition-colors duration-300",
                    isActive ? "border-primary-light/50" : "border-primary-foreground/12",
                  )}
                >
                  <img
                    src={industry.image}
                    alt={industry.alt}
                    width={1280}
                    height={853}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "w-full object-cover transition-all duration-500",
                      isActive ? "aspect-[16/9]" : "aspect-[21/9]",
                    )}
                  />
                  <div
                    className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.15_0.02_255/0.94)_0%,oklch(0.15_0.02_255/0.55)_55%,oklch(0.15_0.02_255/0.25)_100%)]"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => setActive(isActive ? -1 : index)}
                    aria-expanded={isActive}
                    className="absolute inset-0 flex flex-col justify-end p-5 text-left"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="eyebrow flex items-center gap-2.5 text-primary-light">
                        <span
                          className={cn(
                            "h-px w-5 bg-primary-light transition-all duration-300",
                            isActive && "w-8",
                          )}
                          aria-hidden="true"
                        />
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <ArrowUpRight
                        className={cn(
                          "h-4 w-4 shrink-0 transition-all duration-300",
                          isActive ? "rotate-90 text-primary-light" : "text-primary-foreground/60",
                        )}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-2 text-lg font-semibold text-primary-foreground">
                      {industry.name}
                    </span>
                    <span
                      className={cn(
                        "grid transition-all duration-400 ease-out",
                        isActive ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <span className="overflow-hidden">
                        <span className="block max-w-xl text-sm leading-relaxed text-primary-foreground/85">
                          {industry.description}
                        </span>
                      </span>
                    </span>
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
