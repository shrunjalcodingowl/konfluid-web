import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const THEMES = [
  {
    title: "Industrial Process Focus",
    body: "Filtration is offered as part of a wider industrial fluid and process portfolio rather than as a standalone catalogue.",
  },
  {
    title: "Application Focused Approach",
    body: "The recommendation starts from the duty, whether it involves oil mist on a lube oil unit or a liquid or gas line to be filtered.",
  },
  {
    title: "Process Instrumentation Expertise",
    body: "Flow, pressure and level instrumentation sit alongside filtration, so the wider system can be considered together.",
  },
  {
    title: "Integrated System Understanding",
    body: "Lubrication, flow monitoring and filtration are handled by one team familiar with how they interact.",
  },
  {
    title: "Reliable Engineering Approach",
    body: "Solutions are selected for long-term, dependable service in industrial installations.",
  },
  {
    title: "Continuing Industrial Support",
    body: "Industrial fluid and process solutions have been KonFluid's focus since 2015.",
  },
] as const;

const LINKS = [
  { label: "Flow Measurement", href: "/flow-measurement" },
  { label: "Pressure & Level", href: "/pressure-level" },
  { label: "Lubrication Solutions", href: "/lubrication" },
  { label: "Industries", href: "/industries" },
] as const;

export function WhyFiltration() {
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Why KonFluid"
              title="Filtration, Considered With the Whole Process"
              description="KonFluid works across industrial fluid handling, so filtration can be planned alongside the lubrication, flow and pressure equipment already in the system."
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
