import { Droplets, Wind } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { FILT_SOLUTIONS } from "@/lib/filtration";

const COALESCING = FILT_SOLUTIONS.find((s) => s.id === "coalescing")!;

const MEDIA = [
  {
    icon: Droplets,
    title: "Liquid Filtration",
    body: "Coalescing filters are supplied for liquid filtration duties in industrial process lines.",
  },
  {
    icon: Wind,
    title: "Gas Filtration",
    body: "The same solution group covers gas filtration duties within the process system.",
  },
] as const;

export function CoalescingFiltration() {
  return (
    <section id="coalescing" className="relative overflow-hidden bg-secondary py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_75%_45%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden border border-border bg-card">
              <img
                src={COALESCING.media}
                alt={COALESCING.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Featured Solution"
              title="Coalescing Filters"
              description={COALESCING.summary}
            />

            <ul className="mt-9 grid gap-px border border-border bg-border sm:grid-cols-2">
              {MEDIA.map((item) => (
                <li key={item.title} className="bg-background">
                  <div className="flex h-full flex-col p-6">
                    <item.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    <h3 className="mt-4 text-[1.02rem] font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-9 max-w-prose border-l-2 border-primary/40 pl-4 text-sm leading-relaxed text-muted-foreground">
              Selection is handled per application. Share your process media and duty with the
              KonFluid team and the suitable option will be confirmed.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
