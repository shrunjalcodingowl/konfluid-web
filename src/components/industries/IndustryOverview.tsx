import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { INDUSTRIES, SOLUTION_AREAS } from "@/lib/industries";

const MARKERS = [
  { value: String(INDUSTRIES.length), label: "Industries served", note: "Documented in the KonFluid portfolio" },
  { value: String(SOLUTION_AREAS.length), label: "Solution areas", note: "Flow to consistency measurement" },
  { value: "2015", label: "Flowing since", note: "Based in Ahmedabad, Gujarat" },
];

export function IndustryOverview() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Industry Overview"
              title="Built for Demanding Process Environments"
              description="Across mills, plants, treatment works and engine rooms, the underlying requirement repeats: measure what matters, keep equipment protected, and specify components against the duty they actually see."
            />
          </Reveal>

          <Reveal delay={120}>
            <dl className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-3 lg:grid-cols-1">
              {MARKERS.map((marker) => (
                <div key={marker.label} className="bg-background px-6 py-6">
                  <dt className="eyebrow text-primary">{marker.label}</dt>
                  <dd className="mt-2 text-3xl font-semibold text-foreground">{marker.value}</dd>
                  <p className="mt-1 text-sm text-muted-foreground">{marker.note}</p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
