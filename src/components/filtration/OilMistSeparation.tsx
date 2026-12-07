import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { FILT_SOLUTIONS } from "@/lib/filtration";

const MIST = FILT_SOLUTIONS.find((s) => s.id === "oil-mist")!;

const STAGES = [
  { label: "Lube Oil Unit", note: "Where the mist forms" },
  { label: "Oil Mist", note: "Carried to the separator" },
  { label: "Separation", note: "Mist removal by 0.01 micron" },
  { label: "Cleaner Outlet", note: "Discharge from the separator" },
] as const;

export function OilMistSeparation() {
  return (
    <section id="oil-mist" className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Solution"
              title="Oil Mist Separators"
              description={MIST.summary}
            />

            <div className="mt-10 border-l-2 border-primary/50 bg-secondary/60 px-6 py-7">
              <p className="eyebrow text-primary">Documented capability</p>
              <p className="mt-3 font-display text-[2rem] leading-none font-semibold text-foreground sm:text-[2.4rem]">
                0.01 micron
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Removal of mist by 0.01 micron, as documented for the oil mist separator.
              </p>
            </div>

            <a
              href="#explorer"
              className="mt-9 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-3"
            >
              Open in the explorer
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden border border-border bg-card">
              <img
                src={MIST.media}
                alt={MIST.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <figure className="mt-12 border border-border bg-secondary/50 p-6 sm:p-9">
            <figcaption className="eyebrow text-primary">Conceptual path</figcaption>
            <ol className="mt-6 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
              {STAGES.map((stage, index) => (
                <li key={stage.label} className="bg-background">
                  <div className="flex h-full flex-col p-5">
                    <span className="font-display text-xs font-semibold tracking-widest text-primary/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-3 text-[1rem] font-semibold text-foreground">
                      {stage.label}
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {stage.note}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
              Shown as an explanation of where the separator sits. Installation details are
              confirmed per application.
            </p>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
