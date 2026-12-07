import { useState } from "react";
import { ChevronDown, Link2 } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PNEUMATIC_CATEGORIES, type PneumaticCategory } from "@/lib/pneumatic";
import { cn } from "@/lib/utils";

export function PneuExplorer() {
  const first = PNEUMATIC_CATEGORIES[0];
  const [activeId, setActiveId] = useState(first?.id ?? "");
  const [openId, setOpenId] = useState<string | null>(first?.id ?? null);

  if (!first) return null;

  const active = PNEUMATIC_CATEGORIES.find((item) => item.id === activeId) ?? first;

  return (
    <section id="explorer" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Component Explorer"
            title="Explore the CKD Pneumatic Portfolio"
            description="Choose a component group to see its broad role and related documented categories. No unsupported product specifications are implied."
          />
        </Reveal>

        <div className="mt-10 space-y-3 lg:hidden">
          {PNEUMATIC_CATEGORIES.map((item, index) => {
            const open = openId === item.id;
            return (
              <Reveal key={item.id} delay={(index % 4) * 45}>
                <div className="border border-border bg-background">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`pneu-panel-${item.id}`}
                      onClick={() => setOpenId(open ? null : item.id)}
                      className="flex min-h-14 w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors hover:text-primary"
                    >
                      <span className="font-display text-xs font-semibold tracking-widest text-primary/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-[0.95rem] font-semibold text-graphite">
                        {item.shortName}
                      </span>
                      <ChevronDown
                        className={cn("h-4 w-4 shrink-0 text-primary transition-transform", open && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {open ? (
                    <div id={`pneu-panel-${item.id}`} className="animate-[fade-in_0.35s_ease-out_both] border-t border-border">
                      <img src={item.media} alt={item.alt} width={1024} height={640} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                      <div className="p-5"><CategoryDetail item={item} /></div>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14 hidden gap-8 lg:grid lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal>
            <ul className="grid grid-cols-2 gap-2" aria-label="Pneumatic component groups">
              {PNEUMATIC_CATEGORIES.map((item, index) => {
                const selected = item.id === active.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveId(item.id)}
                      onFocus={() => setActiveId(item.id)}
                      onMouseEnter={() => setActiveId(item.id)}
                      className={cn(
                        "group flex min-h-24 w-full cursor-pointer flex-col border p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2",
                        selected ? "border-primary bg-background shadow-card" : "border-border bg-background/60 hover:border-primary/40 hover:bg-background",
                      )}
                    >
                      <span className={cn("font-display text-[0.68rem] font-semibold tracking-widest", selected ? "text-primary" : "text-primary/40")}>
                        {String(index + 1).padStart(2, "0")} {item.family}
                      </span>
                      <span className={cn("mt-2 text-sm leading-snug font-semibold", selected ? "text-primary" : "text-graphite group-hover:text-primary")}>
                        {item.shortName}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <article aria-live="polite" className="sticky top-28 overflow-hidden border border-border bg-background">
              <img key={active.id} src={active.media} alt={active.alt} width={1024} height={576} loading="lazy" className="aspect-[16/9] w-full animate-[fade-in_0.45s_ease-out_both] object-cover" />
              <div key={`${active.id}-body`} className="animate-[fade-in_0.4s_ease-out_both] p-7 xl:p-9"><CategoryDetail item={active} /></div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function CategoryDetail({ item }: { item: PneumaticCategory }) {
  return (
    <>
      <p className="eyebrow text-primary">{item.family}</p>
      <h3 className="mt-3 text-2xl font-semibold text-foreground">{item.name}</h3>
      <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
      <div className="mt-7 border-t border-border pt-5">
        <p className="eyebrow text-muted-foreground">Broad role</p>
        <p className="mt-2 text-sm font-semibold text-graphite">{item.role}</p>
      </div>
      <div className="mt-6">
        <p className="eyebrow flex items-center gap-2 text-muted-foreground">
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          Related categories
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {item.related.map((related) => (
            <li key={related} className="rounded-sm border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-primary">{related}</li>
          ))}
        </ul>
      </div>
    </>
  );
}