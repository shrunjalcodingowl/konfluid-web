import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const THEMES = [
  {
    title: "Broad Flow Portfolio",
    body: "Six documented flow measurement and indication formats, from sight glass indicators to smart meters with signal output.",
  },
  {
    title: "Application Range",
    body: "Solutions covering gas, liquid, oil, lubrication and sealing water duties represented in the company portfolio.",
  },
  {
    title: "Integrated Options",
    body: "Several products combine indication, control, switching and signal output within a single unit.",
  },
  {
    title: "Industrial Focus",
    body: "Formats represented across demanding industrial settings, including paper mills and steel mills.",
  },
] as const;

const LINKS = [
  { label: "Products & Solutions", href: "/#solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Technology Partners", href: "/partners" },
] as const;

export function WhyFlow() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Why KonFluid"
              title="Flow Measurement, Matched to the Duty"
              description="KonFluid represents flow instrumentation across several construction types, so the recommendation can follow the process rather than a single product line."
            />
            <ul className="mt-9 flex flex-wrap gap-3">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex min-h-11 items-center gap-2 rounded-sm border border-border px-4 text-sm font-semibold text-graphite transition-colors hover:border-primary hover:text-primary"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="h-4 w-4 text-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <ul className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {THEMES.map((theme, index) => (
              <li key={theme.title} className="bg-card">
                <Reveal delay={index * 80} className="flex h-full flex-col p-6 sm:p-7">
                  <span className="h-px w-8 bg-primary" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{theme.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{theme.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
