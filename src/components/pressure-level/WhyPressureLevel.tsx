import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const THEMES = [
  {
    title: "Reliable Engineering Solutions",
    body: "Pressure and level instrumentation selected for dependable day-to-day industrial duty.",
  },
  {
    title: "Broad Instrumentation Capability",
    body: "Pressure, level and process access solutions available from a single portfolio.",
  },
  {
    title: "Application-Oriented Approach",
    body: "The recommendation follows the measurement requirement rather than a single product line.",
  },
  {
    title: "Flexible Configurations",
    body: "Modular construction, float and output choices and customized models where required.",
  },
  {
    title: "Long-Term Industrial Focus",
    body: "Process instrumentation has been KonFluid's focus since 2015.",
  },
] as const;

const LINKS = [
  { label: "Flow Measurement", href: "/flow-measurement" },
  { label: "Products & Solutions", href: "/#solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Technology Partners", href: "/partners" },
] as const;

export function WhyPressureLevel() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Why KonFluid"
              title="Pressure & Level, Matched to the Process"
              description="KonFluid works across process instrumentation, so pressure measurement, level detection and instrument serviceability can be considered together rather than in isolation."
            />
            <ul className="mt-9 flex flex-wrap gap-3">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm border border-border px-4 py-2 text-sm font-semibold text-graphite transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-3"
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
