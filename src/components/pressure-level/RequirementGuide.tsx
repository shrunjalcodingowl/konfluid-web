import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PL_REQUIREMENTS, PL_SOLUTIONS } from "@/lib/pressure-level";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All requirements" },
  ...PL_SOLUTIONS.map((s) => ({ id: s.id, label: s.shortName })),
] as const;

export function RequirementGuide() {
  const [filter, setFilter] = useState<string>("all");
  const rows =
    filter === "all" ? PL_REQUIREMENTS : PL_REQUIREMENTS.filter((r) => r.target === filter);

  return (
    <section id="guide" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Requirement Guide"
            title="Which Pressure & Level Solution Fits Your Requirement?"
            description="Start from the requirement and see which documented solution group it points to. Filter the list to a single solution if you already know the direction."
          />
        </Reveal>

        <Reveal delay={80}>
          <ul className="mt-9 flex flex-wrap gap-2" aria-label="Filter requirements by solution">
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(item.id)}
                    className={cn(
                      "min-h-11 cursor-pointer rounded-sm border px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-graphite hover:border-primary/45 hover:text-primary",
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <ul className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2">
          {rows.map((row) => (
            <li key={row.requirement} className="bg-background">
              <div className="flex h-full animate-[fade-in_0.35s_ease-out_both] flex-col p-6">
                <p className="text-[1.02rem] font-semibold text-foreground">{row.requirement}</p>
                <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {row.answer}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
