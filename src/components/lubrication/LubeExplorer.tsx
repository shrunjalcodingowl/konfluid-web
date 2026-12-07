import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { LUBE_SOLUTIONS } from "@/lib/lubrication";
import { cn } from "@/lib/utils";

export function LubeExplorer() {
  const [activeId, setActiveId] = useState(LUBE_SOLUTIONS[0]!.id);
  const [openId, setOpenId] = useState<string | null>(LUBE_SOLUTIONS[0]!.id);
  const active = LUBE_SOLUTIONS.find((s) => s.id === activeId) ?? LUBE_SOLUTIONS[0]!;

  return (
    <section id="explorer" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Solution Explorer"
            title="Five Lubrication Solution Groups"
            description="Select a solution to see what it is, the capabilities documented for it and where it sits in a lubrication system. Capabilities are shown only for the solution that carries them."
          />
        </Reveal>

        {/* Mobile / tablet: stacked expandable panels — never hover-only. */}
        <div className="mt-10 space-y-3 lg:hidden">
          {LUBE_SOLUTIONS.map((solution, index) => {
            const isOpen = openId === solution.id;
            return (
              <Reveal key={solution.id} delay={index * 60}>
                <div className="border border-border bg-background">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`lube-panel-${solution.id}`}
                      onClick={() => setOpenId(isOpen ? null : solution.id)}
                      className="flex min-h-14 w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors duration-200 hover:text-primary"
                    >
                      <span className="font-display text-xs font-semibold tracking-widest text-primary/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-[0.95rem] font-semibold text-graphite">
                        {solution.shortName}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-primary transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen ? (
                    <div
                      id={`lube-panel-${solution.id}`}
                      className="animate-[fade-in_0.35s_ease-out_both] border-t border-border"
                    >
                      <img
                        src={solution.media}
                        alt={solution.alt}
                        width={1024}
                        height={768}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <div className="p-5">
                        <p className="eyebrow text-primary">{solution.kicker}</p>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {solution.summary}
                        </p>
                        <LubeFeatureList
                          features={solution.features}
                          context={solution.context}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Desktop: selector column plus a large technical panel. */}
        <div className="mt-14 hidden gap-10 lg:grid lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <ul className="space-y-3" aria-label="Lubrication solutions">
              {LUBE_SOLUTIONS.map((solution, index) => {
                const isActive = solution.id === active.id;
                return (
                  <li key={solution.id}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveId(solution.id)}
                      onFocus={() => setActiveId(solution.id)}
                      onMouseEnter={() => setActiveId(solution.id)}
                      className={cn(
                        "group flex w-full cursor-pointer items-start gap-4 border p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-3",
                        isActive
                          ? "border-primary/50 bg-background shadow-card"
                          : "border-border bg-background/60 hover:border-primary/35 hover:bg-background",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 font-display text-xs font-semibold tracking-widest transition-colors",
                          isActive ? "text-primary" : "text-primary/35",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">
                        <span
                          className={cn(
                            "block text-[1.02rem] font-semibold transition-colors",
                            isActive ? "text-primary" : "text-graphite group-hover:text-primary",
                          )}
                        >
                          {solution.shortName}
                        </span>
                        <span className="mt-1 block text-xs tracking-wide text-muted-foreground">
                          {solution.kicker}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-4 block h-px transition-all duration-300",
                            isActive ? "w-12 bg-primary" : "w-5 bg-border-strong",
                          )}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <article
              id="lube-active-panel"
              className="flex h-full flex-col overflow-hidden border border-border bg-background"
              aria-live="polite"
            >
              <div className="relative overflow-hidden bg-muted">
                <img
                  key={active.id}
                  src={active.media}
                  alt={active.alt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="aspect-[16/10] w-full animate-[fade-in_0.5s_ease-out_both] object-cover"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,oklch(0.19_0.009_255.6/0.18),transparent_45%)]"
                  aria-hidden="true"
                />
              </div>
              <div
                key={`${active.id}-body`}
                className="flex flex-1 animate-[fade-in_0.45s_ease-out_both] flex-col p-7 xl:p-9"
              >
                <p className="eyebrow text-primary">{active.kicker}</p>
                <h3 className="mt-3 text-2xl font-semibold text-foreground">{active.name}</h3>
                <p className="mt-4 max-w-prose text-[0.95rem] leading-relaxed text-muted-foreground">
                  {active.summary}
                </p>
                <LubeFeatureList features={active.features} context={active.context} />
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function LubeFeatureList({
  features,
  context,
}: {
  features: readonly string[];
  context: readonly string[];
}) {
  return (
    <>
      <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-graphite">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      {context.length > 0 ? (
        <ul className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
          {context.map((item) => (
            <li
              key={item}
              className="rounded-sm bg-secondary px-3 py-1.5 text-xs font-semibold text-primary"
            >
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
