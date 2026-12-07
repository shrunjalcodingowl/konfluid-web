import { Compass, Handshake, ShieldCheck, Wrench } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    description: "Solutions designed around dependable industrial requirements and daily operation.",
  },
  {
    icon: Handshake,
    title: "Trust",
    description: "A lasting partnership approach focused on continued support.",
  },
  {
    icon: Wrench,
    title: "Technical Focus",
    description: "Process instrumentation and industrial component expertise at the core.",
  },
  {
    icon: Compass,
    title: "Application Understanding",
    description: "Coverage spanning multiple process requirements and industrial sectors.",
  },
] as const;

export function Approach() {
  return (
    <section id="approach" className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Our Approach"
            title="Four principles behind every specification"
            description="These principles guide a requirement from the first conversation to a component operating in the plant."
          />
        </Reveal>

        <div className="relative mt-16 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-0 lg:bg-transparent">
          <ul className="contents lg:flex lg:flex-col lg:gap-px lg:bg-border">
            {PRINCIPLES.slice(0, 2).map((item, index) => (
              <PrincipleCard key={item.title} item={item} delay={index * 110} />
            ))}
          </ul>

          {/* Central technical hub tying the four principles together */}
          <Reveal
            delay={140}
            className="order-first flex items-center justify-center bg-background px-6 py-10 md:col-span-2 lg:order-none lg:col-span-1 lg:px-10"
          >
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
              <span
                className="absolute inset-0 rounded-full border border-border"
                aria-hidden="true"
              />
              <span
                className="absolute inset-5 rounded-full border border-dashed border-primary/35"
                aria-hidden="true"
              />
              <span
                className="absolute inset-10 rounded-full bg-brand-gradient opacity-10"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute inset-x-[-18%] top-1/2 hidden h-px bg-[linear-gradient(to_right,transparent,var(--color-border),transparent)] lg:block"
                aria-hidden="true"
              />
              <div className="relative text-center">
                <p className="eyebrow text-primary">KonFluid</p>
                <p className="mt-2 max-w-[8rem] text-sm leading-snug font-semibold text-graphite">
                  Application first, always
                </p>
              </div>
            </div>
          </Reveal>

          <ul className="contents lg:flex lg:flex-col lg:gap-px lg:bg-border">
            {PRINCIPLES.slice(2).map((item, index) => (
              <PrincipleCard key={item.title} item={item} delay={220 + index * 110} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function PrincipleCard({
  item,
  delay,
}: {
  item: (typeof PRINCIPLES)[number];
  delay: number;
}) {
  return (
    <Reveal
      as="li"
      delay={delay}
      className="group relative flex-1 bg-background p-8 transition-colors duration-300 hover:bg-secondary/60 lg:p-9"
    >
      <span
        className="absolute top-0 left-0 h-[2.5px] w-full origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100"
        aria-hidden="true"
      />
      <item.icon
        className="h-7 w-7 text-primary transition-transform duration-300 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      <h3 className="mt-6 text-xl font-semibold text-foreground">{item.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
    </Reveal>
  );
}
