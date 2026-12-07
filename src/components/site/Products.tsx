import { ArrowRight, Check } from "lucide-react";
import flowmeter from "@/assets/product-flowmeter.jpg";
import pressure from "@/assets/product-pressure.jpg";
import lubricator from "@/assets/product-lubricator.jpg";
import filter from "@/assets/product-filter.jpg";
import pneumatic from "@/assets/product-pneumatic.jpg";
import { ActionLink } from "./ActionLink";
import { Container, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";

type Product = {
  image: string;
  alt: string;
  label: string;
  title: string;
  outcome: string;
  highlights: string[];
  featured?: boolean;
};

const PRODUCTS: Product[] = [
  {
    image: flowmeter,
    alt: "Metal tube variable area flow meter with flanged process connections",
    label: "Flow Measurement",
    title: "Variable area & metal tube flow meters",
    outcome:
      "Read flow directly at the line, including on media and duties where powered meters are impractical.",
    highlights: [
      "Glass and metal tube constructions for demanding media",
      "Direct reading — no external power required",
      "Configured to line size, medium and duty point",
    ],
    featured: true,
  },
  {
    image: pressure,
    alt: "Stainless steel industrial pressure transmitter",
    label: "Pressure",
    title: "Pressure transmitters & switches",
    outcome: "Hold process pressure inside safe limits and feed control systems with dependable signals.",
    highlights: ["Gauge and absolute ranges", "Stable output under cycling"],
  },
  {
    image: lubricator,
    alt: "Automatic single-point grease lubricator cartridge",
    label: "Lubrication",
    title: "Automatic grease lubricators",
    outcome: "Keep bearings fed continuously and cut unplanned stoppages caused by manual greasing gaps.",
    highlights: ["Adjustable dispensing periods", "Single and multi-point setups"],
  },
  {
    image: filter,
    alt: "Aluminium industrial coalescing filter housing",
    label: "Filtration",
    title: "Coalescing filtration",
    outcome: "Remove oil aerosols and moisture before they reach instruments, valves and actuators.",
    highlights: ["Fine oil-aerosol removal", "Protects downstream instrumentation"],
  },
  {
    image: pneumatic,
    alt: "Pneumatic valve manifold with brass fittings",
    label: "Pneumatics",
    title: "Pneumatic valves & components",
    outcome: "Build actuation circuits from components rated for continuous industrial cycling.",
    highlights: ["Directional valves and fittings", "Rated for continuous duty"],
  },
];

const featured = PRODUCTS.find((product) => product.featured) ?? PRODUCTS[0]!;
const supporting = PRODUCTS.filter((product) => product !== featured);

export function Products() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Capabilities"
            title="Components selected for what they solve"
            description="A short cross-section of the KonFluid range — chosen to show the breadth of process and industrial applications we support."
          />
          <ActionLink href="#solutions" variant="outline" className="self-start lg:self-auto">
            View All Solutions
          </ActionLink>
        </Reveal>

        {/* Lead capability: horizontal editorial panel — content sets its own height */}
        <Reveal className="mt-14">
          <article className="group grid overflow-hidden border border-border bg-card transition-all duration-300 hover:border-primary/35 hover:shadow-lift lg:grid-cols-2">
            <div className="relative overflow-hidden bg-secondary">
              <img
                src={featured.image}
                alt={featured.alt}
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                className="h-56 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-80 lg:h-full lg:min-h-[19rem]"
              />
              <span className="absolute top-4 left-4 bg-background/90 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.16em] text-primary uppercase">
                {featured.label}
              </span>
            </div>

            <div className="flex flex-col justify-center gap-5 p-7 sm:p-10">
              <h3 className="text-2xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary sm:text-3xl">
                {featured.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {featured.outcome}
              </p>
              <ul className="grid gap-2.5 border-t border-border pt-5">
                {featured.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-snug text-graphite/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
              <CapabilityCta />
            </div>
          </article>
        </Reveal>

        {/* Supporting capabilities: compact cards sized by their own content */}
        <div className="mt-6 grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {supporting.map((product, index) => (
            <Reveal key={product.title} delay={index * 70}>
              <article className="group flex flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lift">
                <div className="relative overflow-hidden bg-secondary">
                  <img
                    src={product.image}
                    alt={product.alt}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 bg-background/90 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.16em] text-primary uppercase">
                    {product.label}
                  </span>
                </div>

                <div className="flex flex-col gap-3 p-6">
                  <h3 className="text-lg leading-snug font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                    {product.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{product.outcome}</p>
                  <ul className="space-y-2 border-t border-border pt-4">
                    {product.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-[0.8rem] leading-snug text-graphite/85"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <CapabilityCta />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CapabilityCta() {
  return (
    <a
      href="#contact"
      className="inline-flex min-h-11 items-center gap-2 self-start text-xs font-semibold tracking-[0.14em] text-primary uppercase transition-colors duration-200 hover:text-primary-dark"
    >
      Discuss application
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </a>
  );
}
