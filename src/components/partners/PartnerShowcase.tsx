import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PARTNERS } from "@/lib/partners";
import { cn } from "@/lib/utils";

export function PartnerShowcase() {
  const [activeId, setActiveId] = useState(PARTNERS[0]!.id);
  const active = PARTNERS.find((p) => p.id === activeId) ?? PARTNERS[0]!;
  const activeIndex = PARTNERS.findIndex((p) => p.id === active.id);

  return (
    <section id="showcase" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Partner Showcase"
            title="The Brands Behind the Portfolio"
            description="Each of these companies is presented as a technology partner in KonFluid's company material. Select a partner to bring it forward."
          />
        </Reveal>

        {/* Mobile / tablet: horizontal selector rail above the featured panel. */}
        <Reveal delay={100} className="mt-12 lg:hidden">
          <div
            className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
            aria-label="Technology partners"
          >
            <div className="flex w-max gap-2 pb-1">
              {PARTNERS.map((partner) => (
                <button
                  key={partner.id}
                  type="button"
                  aria-pressed={partner.id === active.id}
                  onClick={() => setActiveId(partner.id)}
                  className={cn(
                    "min-h-11 shrink-0 rounded-sm border px-4 text-sm font-semibold transition-all duration-200",
                    partner.id === active.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-graphite hover:border-primary hover:text-primary",
                  )}
                >
                  {partner.name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:mt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Desktop: vertical partner navigation. */}
          <Reveal className="hidden lg:block">
            <ul className="border-t border-border" aria-label="Technology partners">
              {PARTNERS.map((partner, index) => {
                const isActive = partner.id === active.id;
                return (
                  <li key={partner.id} className="border-b border-border">
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveId(partner.id)}
                      onMouseEnter={() => setActiveId(partner.id)}
                      onFocus={() => setActiveId(partner.id)}
                      className={cn(
                        "group flex w-full items-center gap-4 px-4 py-4 text-left transition-colors duration-200",
                        isActive ? "bg-background" : "hover:bg-background/70",
                      )}
                    >
                      <span
                        className={cn(
                          "font-display text-xs font-semibold tracking-widest transition-colors",
                          isActive ? "text-primary" : "text-primary/40",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "flex-1 text-[0.95rem] font-semibold transition-colors",
                          isActive ? "text-primary" : "text-graphite group-hover:text-primary",
                        )}
                      >
                        {partner.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-px transition-all duration-300",
                          isActive ? "w-8 bg-primary" : "w-3 bg-border-strong",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <article
              className="relative flex h-full flex-col overflow-hidden border border-border bg-background"
              aria-live="polite"
            >
              <div className="relative isolate flex min-h-[220px] flex-1 items-center justify-center overflow-hidden bg-graphite px-8 py-14 sm:min-h-[300px]">
                <div
                  className="tech-grid-invert pointer-events-none absolute inset-0 opacity-20"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_65%_at_50%_45%,oklch(0.6_0.14_255/0.32)_0%,transparent_72%)]"
                  aria-hidden="true"
                />
                <RegistrationMarks />
                <p
                  key={active.id}
                  className="relative animate-[fade-in_0.45s_ease-out_both] text-center font-display text-[clamp(1.6rem,6vw,3rem)] leading-none font-semibold tracking-tight text-primary-foreground italic"
                >
                  {active.mark}
                </p>
              </div>

              <div className="border-t border-border p-6 sm:p-8">
                <p className="eyebrow text-primary">Technology Partner</p>
                <h3 className="mt-3 text-xl font-semibold text-foreground sm:text-2xl">
                  {active.name}
                </h3>
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
                  Presented within KonFluid's technology ecosystem alongside its process
                  instrumentation, lubrication, filtration and pneumatic solution areas.
                </p>
                <p className="mt-5 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-graphite uppercase">
                  <span>
                    {String(activeIndex + 1).padStart(2, "0")} / {String(PARTNERS.length).padStart(2, "0")}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** Engineering registration marks framing the featured partner lockup. */
function RegistrationMarks() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-6 sm:inset-8">
      {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "left-0 bottom-0 border-l border-b", "right-0 bottom-0 border-r border-b"].map(
        (pos) => (
          <span key={pos} className={cn("absolute h-5 w-5 border-primary-light/50", pos)} />
        ),
      )}
    </span>
  );
}
