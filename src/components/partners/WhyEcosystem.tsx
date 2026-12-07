import { Layers, Compass, Gauge, Handshake } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const POINTS = [
  {
    icon: Layers,
    title: "Broader Solution Coverage",
    body: "A wider technology ecosystem supports the range of solutions represented in KonFluid's portfolio.",
  },
  {
    icon: Gauge,
    title: "Technical Depth",
    body: "Different technology brands each contribute to the breadth of the company's industrial solution offering.",
  },
  {
    icon: Compass,
    title: "Application Flexibility",
    body: "The portfolio spans multiple process requirements, from measurement through lubrication and pneumatics.",
  },
  {
    icon: Handshake,
    title: "Long-Term Orientation",
    body: "KonFluid positions itself as a reliable, trustworthy and long-lasting partner to the plants it works with.",
  },
];

export function WhyEcosystem() {
  return (
    <section id="why-ecosystem" className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why It Matters"
            title="Why the Technology Ecosystem Matters"
            description="The ecosystem is what allows a single supplier conversation to cover several parts of a plant's process requirements."
          />
        </Reveal>

        <ul className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2">
          {POINTS.map((point, index) => (
            <Reveal as="li" key={point.title} delay={index * 90} className="block bg-background">
              <div className="group h-full p-7 transition-colors duration-300 hover:bg-card sm:p-9">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-secondary text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
                  <point.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-foreground">{point.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={140} className="mt-10">
          <p className="text-sm text-muted-foreground">
            Explore the{" "}
            <a href="/#solutions" className="font-semibold text-primary underline-offset-4 hover:underline">
              products &amp; solutions
            </a>
            , the{" "}
            <a href="/industries" className="font-semibold text-primary underline-offset-4 hover:underline">
              industries we serve
            </a>{" "}
            or{" "}
            <a href="/about" className="font-semibold text-primary underline-offset-4 hover:underline">
              more about KonFluid
            </a>
            .
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
