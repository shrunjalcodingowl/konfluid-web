import chemical from "@/assets/industry-chemical.jpg";
import coating from "@/assets/industry-coating.jpg";
import dairy from "@/assets/industry-dairy.jpg";
import marine from "@/assets/industry-marine.jpg";
import metal from "@/assets/industry-metal.jpg";
import oil from "@/assets/industry-oil.jpg";
import paper from "@/assets/industry-paper.jpg";
import water from "@/assets/industry-water.jpg";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const INDUSTRIES = [
  { name: "Pulp & Paper", image: paper, note: "Stock, steam and utility measurement across the mill.", alt: "Paper machine reel in a pulp and paper mill" },
  { name: "Metal & Mining", image: metal, note: "Instrumentation and lubrication for demanding plant conditions.", alt: "Molten metal processing in a steel plant" },
  { name: "Chemical & Fertilizer", image: chemical, note: "Measurement and control for aggressive process media.", alt: "Chemical process plant with reactor vessels and piping" },
  { name: "Oil & Energy", image: oil, note: "Monitoring and protection for continuous operations.", alt: "Oil and energy refinery installation at dusk" },
  { name: "Marine", image: marine, note: "Components suited to demanding shipboard environments.", alt: "Marine engine room piping and equipment" },
  { name: "Dairy, Food & Beverage", image: dairy, note: "Hygienic measurement across processing lines.", alt: "Stainless steel tanks in a dairy processing facility" },
  { name: "Painting & Coating", image: coating, note: "Air preparation and fluid control for coating lines.", alt: "Industrial robotic painting and coating line" },
  { name: "Water & Wastewater", image: water, note: "Flow, level and turbidity monitoring for treatment plants.", alt: "Water treatment plant clarifier basins" },
] as const;

export function AboutIndustries() {
  return (
    <section id="industries" className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Sectors where our components go to work"
            description="Requirements differ by sector. Media, duty cycle and environment all influence the specification."
          />
        </Reveal>

        <ul className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, index) => (
            <Reveal
              as="li"
              key={industry.name}
              delay={(index % 4) * 70}
              className="group relative bg-background"
            >
              <div className="relative overflow-hidden">
                <img
                  src={industry.image}
                  alt={industry.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span
                  className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.16_0.02_255/0.72)_0%,transparent_58%)]"
                  aria-hidden="true"
                />
                <h3 className="absolute right-4 bottom-4 left-4 text-base font-semibold text-primary-foreground">
                  {industry.name}
                </h3>
              </div>
              <p className="p-5 text-sm leading-relaxed text-muted-foreground">{industry.note}</p>
              <span
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
