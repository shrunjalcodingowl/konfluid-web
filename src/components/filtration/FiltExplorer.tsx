import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { FILT_SOLUTIONS, type FiltSolution } from "@/lib/filtration";
import { cn } from "@/lib/utils";

export function FiltExplorer() {
  const [activeId, setActiveId] = useState(FILT_SOLUTIONS[0]!.id);
  const [openId, setOpenId] = useState<string | null>(FILT_SOLUTIONS[0]!.id);
  const active = FILT_SOLUTIONS.find((s) => s.id === activeId) ?? FILT_SOLUTIONS[0]!;

  return (
    <section id="explorer" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Solution Explorer"
            title="Two Filtration Solution Groups"
            description="Select a solution to see its documented application and capability. Only the information carried by that solution is shown."
          />
        </Reveal>

        {/* Mobile / tablet: stacked expandable panels — never hover-only. */}
        <div className="mt-10 space-y-3 lg:hidden">
          {FILT_SOLUTIONS.map((solution, index) => {
            const isOpen = openId === solution.id;
            return (
              <Reveal key={solution.id} delay={index * 60}>
                <div className="border border-border bg-background">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`filt-panel-${solution.id}`}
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
                      id={`filt-panel-${solution.id}`}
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
                        <SolutionDetail solution={solution} />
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
            <ul className="space-y-3" aria-label="Filtration solutions">
              {FILT_SOLUTIONS.map((solution, index) => {
                const isActive = solution.id === active.id;
                return (
                  <li key={solution.id}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveId(solution.id)}
                      className={cn(
                        "group flex w-full cursor-pointer items-start gap-4 border px-5 py-5 text-left transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-3",
                        isActive
                          ? "border-primary bg-background shadow-[inset_3px_0_0_0_var(--color-primary)]"
                          : "border-border bg-background/60 hover:border-primary/45 hover:bg-background",
                      )}
                    >
                      <span
                        className={cn(
                          "font-display text-xs font-semibold tracking-widest",
                          isActive ? "text-primary" : "text-primary/50",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block text-[1.02rem] font-semibold",
                            isActive ? "text-primary" : "text-graphite",
                          )}
                        >
                          {solution.name}
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {solution.kicker}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <article
              key={active.id}
              className="animate-[fade-in_0.4s_ease-out_both] border border-border bg-background"
            >
              <img
                src={active.media}
                alt={active.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-8">
                <p className="eyebrow text-primary">{active.kicker}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
                  {active.name}
                </h3>
                <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground">
                  {active.summary}
                </p>
                <SolutionDetail solution={active} />
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function SolutionDetail({ solution }: { solution: FiltSolution }) {
  return (
    <div className="mt-7 grid gap-7 sm:grid-cols-2">
      <div>
        <p className="eyebrow text-muted-foreground">Application</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {solution.applications.map((application) => (
            <li
              key={application}
              className="rounded-sm border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-graphite"
            >
              {application}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="eyebrow text-muted-foreground">Documented capability</p>
        <ul className="mt-3 space-y-2">
          {solution.capabilities.map((capability) => (
            <li key={capability} className="flex items-start gap-2 text-sm text-graphite">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {capability}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
