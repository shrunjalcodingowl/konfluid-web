import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { ActionLink } from "@/components/site/ActionLink";
import { INDUSTRIES } from "@/lib/industries";
import { cn } from "@/lib/utils";

export function IndustryExplorer() {
  const [active, setActive] = useState(0);
  const current = INDUSTRIES[active]!;

  return (
    <section id="explorer" className="bg-graphite py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Industry Explorer"
            title="Select an Industry, See the Process Focus"
            description="Each environment brings its own media, duty cycle and access constraints. Choose an industry to see how KonFluid's solution areas line up with it."
          />
        </Reveal>

        {/* Desktop: selector rail + large visual panel */}
        <Reveal delay={100} className="mt-14 hidden lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <ul className="border-t border-primary-foreground/12" role="list">
              {INDUSTRIES.map((industry, index) => {
                const isActive = active === index;
                return (
                  <li key={industry.id} className="border-b border-primary-foreground/12">
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      aria-pressed={isActive}
                      className={cn(
                        "group relative flex w-full cursor-pointer items-center gap-4 py-4 pr-2 pl-5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light",
                        isActive
                          ? "text-primary-foreground"
                          : "text-primary-foreground/50 hover:text-primary-foreground/85",
                      )}
                    >
                      <span
                        className={cn(
                          "absolute inset-y-0 left-0 w-[3px] origin-top bg-primary-light transition-transform duration-500 ease-out",
                          isActive ? "scale-y-100" : "scale-y-0",
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "font-mono text-xs tabular-nums transition-colors",
                          isActive ? "text-primary-light" : "text-primary-foreground/35",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-lg font-semibold">
                        {industry.name}
                      </span>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 shrink-0 transition-all duration-300",
                          isActive
                            ? "translate-x-0 text-primary-light opacity-100"
                            : "-translate-x-2 opacity-0",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <figure className="relative isolate overflow-hidden border border-primary-foreground/12">
              {INDUSTRIES.map((industry, index) => (
                <img
                  key={industry.id}
                  src={industry.image}
                  alt={industry.alt}
                  width={1280}
                  height={853}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className={cn(
                    "aspect-[16/10] w-full object-cover transition-all duration-700 ease-out",
                    index === 0 ? "relative" : "absolute inset-0 h-full",
                    active === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                  )}
                  aria-hidden={active !== index}
                />
              ))}
              <div
                className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.15_0.02_255/0.82)_0%,transparent_58%)]"
                aria-hidden="true"
              />
            </figure>

            <div key={current.id} className="animate-[fade-in_0.5s_ease-out_both] border border-t-0 border-primary-foreground/12 bg-graphite/60 p-7 sm:p-9">
              <h3 className="text-2xl font-semibold text-primary-foreground">{current.name}</h3>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                {current.summary}
              </p>
              <p className="mt-3 text-sm text-primary-foreground/60">{current.focus}</p>

              <p className="eyebrow mt-7 text-primary-light">Relevant solution areas</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {current.areas.map((area) => (
                  <li
                    key={area}
                    className="border border-primary-foreground/20 px-3 py-1.5 text-xs font-semibold tracking-wide text-primary-foreground/85 uppercase"
                  >
                    {area}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <ActionLink href="/#solutions" variant="ghostLight">
                  View solution areas
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ActionLink>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mobile / tablet: touch accordion */}
        <div className="mt-12 flex flex-col gap-3 lg:hidden">
          {INDUSTRIES.map((industry, index) => {
            const isActive = active === index;
            return (
              <Reveal key={industry.id} delay={Math.min(index * 40, 160)}>
                <article
                  className={cn(
                    "overflow-hidden border transition-colors duration-300",
                    isActive ? "border-primary-light/50" : "border-primary-foreground/12",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActive(isActive ? -1 : index)}
                    aria-expanded={isActive}
                    className="flex min-h-14 w-full cursor-pointer items-center gap-3 px-4 py-4 text-left"
                  >
                    <span
                      className={cn(
                        "font-mono text-xs tabular-nums",
                        isActive ? "text-primary-light" : "text-primary-foreground/40",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 text-base font-semibold text-primary-foreground">
                      {industry.name}
                    </span>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform duration-300",
                        isActive ? "rotate-90 text-primary-light" : "text-primary-foreground/50",
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    className={cn(
                      "grid transition-all duration-500 ease-out",
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <img
                        src={industry.image}
                        alt={industry.alt}
                        width={1280}
                        height={853}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <div className="px-4 pt-4 pb-5">
                        <p className="text-sm leading-relaxed text-primary-foreground/80">
                          {industry.summary}
                        </p>
                        <p className="mt-2 text-sm text-primary-foreground/60">{industry.focus}</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {industry.areas.map((area) => (
                            <li
                              key={area}
                              className="border border-primary-foreground/20 px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-primary-foreground/85 uppercase"
                            >
                              {area}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
