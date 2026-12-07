import { Container, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";

const PARTNERS = [
  "Kayflow Instruments",
  "Satron Instruments",
  "MEPB Industries",
  "Flow-Mon",
  "CKD",
  "Contec",
  "Jouka",
  "RFT Riko",
  "Gruetzner",
  "Assalub",
] as const;

export function Partners() {
  return (
    <section id="partners" className="bg-graphite py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            tone="dark"
            eyebrow="Technology Partners"
            title="Trusted Technology. Stronger Industrial Solutions."
            description="KonFluid solutions are built on technologies from established international manufacturers — selected, integrated and supported for Indian process industries."
          />
        </Reveal>

        {/* Partner ecosystem: scrollable rail on small screens, balanced grid on desktop */}
        <Reveal delay={120} className="relative mt-16">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-[linear-gradient(to_right,var(--color-graphite),transparent)] sm:w-16 lg:hidden"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-[linear-gradient(to_left,var(--color-graphite),transparent)] sm:w-16 lg:hidden"
            aria-hidden="true"
          />
          <ul className="flex divide-x divide-primary-foreground/10 overflow-x-auto border-y border-primary-foreground/10 [scrollbar-width:none] lg:grid lg:grid-cols-5 lg:divide-x-0 lg:overflow-visible lg:border [&::-webkit-scrollbar]:hidden">
            {PARTNERS.map((partner, index) => (
              <li
                key={partner}
                className="group shrink-0 lg:border-r lg:border-b lg:border-primary-foreground/10 lg:[&:nth-child(5n)]:border-r-0 lg:[&:nth-child(n+6)]:border-b-0"
              >
                <div className="relative flex h-24 items-center justify-center px-10 transition-colors duration-300 hover:bg-primary-foreground/6 sm:h-28 sm:px-12 lg:px-4">
                  <span
                    className="absolute inset-x-10 bottom-0 h-[2px] origin-left scale-x-0 bg-primary-light transition-transform duration-300 ease-out group-hover:scale-x-100 sm:inset-x-12 lg:inset-x-4"
                    aria-hidden="true"
                  />
                  <span className="font-display text-base font-semibold tracking-tight whitespace-nowrap text-primary-foreground/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-primary-foreground sm:text-lg">
                    {partner}
                  </span>
                  <span className="sr-only">Technology partner {index + 1}</span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={200} className="mx-auto mt-12 max-w-2xl text-center">
          <p className="text-sm leading-relaxed text-primary-foreground/65">
            Working with these manufacturers lets KonFluid specify proven components rather than
            experiment at a plant's expense — every recommendation is backed by a technology that
            has already earned its place in process industry.
          </p>
          <a
            href="/partners"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-foreground/85 transition-colors hover:text-primary-foreground"
          >
            Explore the technology ecosystem
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
