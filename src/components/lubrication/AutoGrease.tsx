import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { LUBE_SOLUTIONS } from "@/lib/lubrication";

const AUTO = LUBE_SOLUTIONS.find((solution) => solution.id === "auto-grease");

const HEADLINE = [
  { value: "Electro Chemical", label: "Lubricator type" },
  { value: "Electro Mechanical", label: "Lubricator type" },
] as const;

const ATTRIBUTES = [
  {
    title: "Grease at regular intervals",
    body: "The lubricator dispenses grease at regular intervals rather than relying on manual rounds.",
  },
  {
    title: "Difficult lubrication points",
    body: "Suitable for lubrication points that are awkward or unsafe to reach during operation.",
  },
  {
    title: "Avoids under and over lubrication",
    body: "Regular, controlled dispensing helps avoid both under lubrication and over lubrication.",
  },
  {
    title: "Single point systems",
    body: "Single point lubrication for an individual bearing or lubrication location.",
  },
  {
    title: "Multiple point systems",
    body: "Multiple point lubrication where several points are served from one arrangement.",
  },
  {
    title: "PLC controlled units",
    body: "PLC controlled units are available, alongside distributors and accessories.",
  },
] as const;

export function AutoGrease() {
  if (!AUTO) return null;

  return (
    <section id="automatic" className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Solution"
              title="Automatic Grease Lubrication"
              description={AUTO.summary}
            />

            <dl className="mt-10 grid gap-5 sm:grid-cols-2">
              {HEADLINE.map((spec) => (
                <div
                  key={spec.value}
                  className="border-l-2 border-primary/50 bg-secondary/60 px-5 py-5"
                >
                  <dt className="eyebrow text-primary">{spec.label}</dt>
                  <dd className="mt-3 font-display text-[1.35rem] leading-tight font-semibold text-foreground sm:text-[1.55rem]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="#explorer"
              className="mt-9 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-3"
            >
              Open in the explorer
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden border border-border bg-card">
              <img
                src={AUTO.media}
                alt={AUTO.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {ATTRIBUTES.map((item, index) => (
            <li key={item.title} className="bg-background">
              <Reveal delay={index * 60} className="h-full">
                <div className="flex h-full flex-col p-6">
                  <h3 className="text-[1.02rem] font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
