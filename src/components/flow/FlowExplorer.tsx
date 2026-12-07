import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { FLOW_CATEGORIES } from "@/lib/flow";
import { cn } from "@/lib/utils";

export function FlowExplorer() {
  const [activeId, setActiveId] = useState(FLOW_CATEGORIES[0]!.id);
  const [openId, setOpenId] = useState<string | null>(FLOW_CATEGORIES[0]!.id);
  const active = FLOW_CATEGORIES.find((c) => c.id === activeId) ?? FLOW_CATEGORIES[0]!;

  return (
    <section id="explorer" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Solution Explorer"
            title="Six Documented Flow Measurement Formats"
            description="Select a category to see the construction, media and options documented for it. Features differ between categories and are only shown where they apply."
          />
        </Reveal>

        {/* Mobile / tablet: stacked expandable panels — no hover dependency. */}
        <div className="mt-10 space-y-3 lg:hidden">
          {FLOW_CATEGORIES.map((category, index) => {
            const isOpen = openId === category.id;
            return (
              <Reveal key={category.id} delay={index * 60}>
                <div className="border border-border bg-background">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`flow-panel-${category.id}`}
                      onClick={() => setOpenId(isOpen ? null : category.id)}
                      className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-200 hover:text-primary"
                    >
                      <span className="font-display text-xs font-semibold tracking-widest text-primary/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "flex-1 text-[0.95rem] font-semibold transition-colors",
                          isOpen ? "text-primary" : "text-graphite",
                        )}
                      >
                        {category.shortName}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-primary transition-transform duration-300",
                          isOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen ? (
                    <div
                      id={`flow-panel-${category.id}`}
                      className="animate-[fade-in_0.35s_ease-out_both] border-t border-border"
                    >
                      <img
                        src={category.media}
                        alt={category.alt}
                        width={1024}
                        height={768}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <div className="p-5">
                        <p className="eyebrow text-primary">{category.kicker}</p>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {category.summary}
                        </p>
                        <FeatureList features={category.features} context={category.context} />
                      </div>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Desktop: numbered selector rail plus a large product panel. */}
        <div className="mt-14 hidden gap-12 lg:grid lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <ul className="border-t border-border-strong/60" aria-label="Flow measurement categories">
              {FLOW_CATEGORIES.map((category, index) => {
                const isActive = category.id === active.id;
                return (
                  <li key={category.id} className="border-b border-border-strong/60">
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveId(category.id)}
                      onFocus={() => setActiveId(category.id)}
                      onMouseEnter={() => setActiveId(category.id)}
                      className="group flex w-full items-start gap-4 py-5 text-left transition-colors duration-200"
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
                          {category.shortName}
                        </span>
                        <span className="mt-1 block text-xs tracking-wide text-muted-foreground">
                          {category.kicker}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-3 h-px transition-all duration-300",
                          isActive ? "w-10 bg-primary" : "w-4 bg-border-strong",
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
              id="flow-active-panel"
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
              <div key={`${active.id}-body`} className="flex flex-1 animate-[fade-in_0.45s_ease-out_both] flex-col p-7 xl:p-9">
                <p className="eyebrow text-primary">{active.kicker}</p>
                <h3 className="mt-3 text-2xl font-semibold text-foreground">{active.name}</h3>
                <p className="mt-4 max-w-prose text-[0.95rem] leading-relaxed text-muted-foreground">
                  {active.summary}
                </p>
                <FeatureList features={active.features} context={active.context} />
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function FeatureList({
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
