import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { SOLUTION_AREAS } from "@/lib/partners";
import { INDUSTRIES } from "@/lib/industries";

const LAYERS = [
  {
    label: "Technology Partners",
    note: "The brands presented in KonFluid's company material.",
    items: ["Ten technology brands"],
  },
  {
    label: "Technology & Components",
    note: "Instruments, lubrication equipment, filtration and pneumatic components.",
    items: ["Instrumentation", "Lubrication equipment", "Filtration", "Pneumatics"],
  },
  {
    label: "KonFluid Solution Areas",
    note: "The solution areas documented in the company portfolio.",
    items: [...SOLUTION_AREAS],
  },
  {
    label: "Industrial Applications",
    note: "The industries KonFluid serves.",
    items: INDUSTRIES.map((industry) => industry.name),
  },
];

export function TechRelationship() {
  return (
    <section id="relationship" className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Technology & Solutions"
            title="From Technology to Application"
            description="A conceptual view of how the technology ecosystem supports KonFluid's documented solution areas and the industries they serve. It shows breadth, not a partner-by-partner product mapping."
          />
        </Reveal>

        <ol className="mt-14 space-y-px border border-border bg-border">
          {LAYERS.map((layer, index) => (
            <Reveal as="li" key={layer.label} delay={index * 90} className="block bg-background">
              <div className="grid gap-5 p-6 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8 sm:p-8">
                <div>
                  <p className="font-display text-xs font-semibold tracking-widest text-primary/45">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{layer.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{layer.note}</p>
                </div>
                <ul className="flex flex-wrap content-start gap-2">
                  {layer.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-sm border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-graphite"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120} className="mt-8">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Individual technology brands contribute to different parts of this picture; the
            relationships above are indicative of ecosystem breadth rather than a claim that every
            partner supplies every solution area.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
