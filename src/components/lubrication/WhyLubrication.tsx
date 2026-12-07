import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const THEMES = [
  {
    title: "Broad Lubrication Portfolio",
    body: "Automatic lubricators, grease lubrication systems, pumps, flow meters and oil tank breathers in one portfolio.",
  },
  {
    title: "Delivery and Monitoring Together",
    body: "Grease and oil delivery can be considered alongside the flow monitoring that shows what is reaching the point.",
  },
  {
    title: "Application Focused Solutions",
    body: "The recommendation follows the machinery and lubrication requirement rather than a single product line.",
  },
  {
    title: "Flexible Configurations",
    body: "Single point or multiple point, progressive or dual line, with PLC controlled units, distributors and accessories.",
  },
  {
    title: "Industrial Process Focus",
    body: "Documented lubrication duties include bearings, gearboxes, paper mills and steel mills.",
  },
  {
    title: "Continuing Engineering Approach",
    body: "Industrial fluid and process solutions have been KonFluid's focus since 2015.",
  },
] as const;

const LINKS = [
  { label: "Flow Measurement", href: "/flow-measurement" },
  { label: "Pressure & Level", href: "/pressure-level" },
  { label: "Industries", href: "/industries" },
  { label: "Technology Partners", href: "/partners" },
] as const;

export function WhyLubrication() {
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Why KonFluid"
              title="Lubrication, Matched to the Machinery"
              description="KonFluid works across industrial fluid handling, so grease delivery, automatic lubrication and oil flow monitoring can be planned together rather than sourced piece by piece."
            />
            <ul className="mt-9 flex flex-wrap gap-3">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm border border-border bg-background px-4 py-2 text-sm font-semibold text-graphite transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-3"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
            {THEMES.map((theme, index) => (
              <li key={theme.title} className="bg-background">
                <Reveal delay={index * 70} className="h-full">
                  <div className="flex h-full flex-col p-6">
                    <h3 className="text-[1.02rem] font-semibold text-foreground">{theme.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {theme.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
