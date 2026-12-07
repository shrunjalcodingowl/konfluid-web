import aboutHero from "@/assets/about-hero.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";

const HERO_FACTS = [
  { label: "Established", value: "2015" },
  { label: "Base", value: "Ahmedabad, Gujarat" },
  { label: "Focus", value: "Process instrumentation" },
];

export function AboutHero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[74svh] items-end overflow-hidden bg-graphite pt-28 pb-14 sm:pb-20"
    >
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={aboutHero}
          alt="Stainless steel process pipework with a pressure transmitter and instrument manifold"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="hero-drift h-full w-full object-cover"
        />
      </div>

      {/* Deep navy environment, lit from the right so the composition differs from the homepage hero */}
      <div
        className="absolute inset-0 -z-20 bg-[linear-gradient(255deg,oklch(0.16_0.02_255/0.94)_0%,oklch(0.17_0.022_255/0.9)_45%,oklch(0.3_0.09_255/0.7)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(65%_55%_at_82%_22%,oklch(0.6_0.14_255/0.32)_0%,transparent_66%),linear-gradient(to_top,oklch(0.13_0.015_255/0.94)_0%,transparent_48%)]"
        aria-hidden="true"
      />
      <div
        className="tech-grid-invert pointer-events-none absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(75%_70%_at_70%_35%,black,transparent)]"
        aria-hidden="true"
      />
      <AxisMarks />

      <Container className="relative">
        <p className="eyebrow flex animate-[fade-in_0.7s_ease-out_0.15s_both] items-center gap-3 text-primary-foreground/70">
          <span className="h-px w-10 bg-primary-light/70" aria-hidden="true" />
          About KonFluid Engineers
        </p>

        <h1 className="mt-6 max-w-4xl animate-[fade-in_0.9s_ease-out_0.28s_both] text-[2.05rem] leading-[1.07] font-semibold text-primary-foreground sm:text-[3rem] lg:text-[3.9rem]">
          Engineering Confidence
          <span className="block text-primary-foreground/65">Into Every Process</span>
        </h1>

        <p className="mt-7 max-w-2xl animate-[fade-in_0.9s_ease-out_0.42s_both] text-base leading-relaxed text-primary-foreground/78 sm:text-lg">
          KonFluid Engineers supplies process instrumentation and lubrication-related components to
          industrial plants and OEMs — measurement, monitoring and control hardware selected around
          the application it has to serve.
        </p>

        <div className="mt-10 flex animate-[fade-in_0.9s_ease-out_0.55s_both] flex-col gap-3 sm:flex-row sm:items-center">
          <ActionLink href="#connect" variant="solidLight" size="lg">
            Talk to an Expert
          </ActionLink>
          <ActionLink href="/#solutions" variant="ghostLight" size="lg">
            View Solutions
          </ActionLink>
        </div>

        <dl className="mt-12 grid animate-[fade-in_1s_ease-out_0.7s_both] grid-cols-1 gap-px overflow-hidden border border-primary-foreground/12 bg-primary-foreground/12 sm:mt-14 sm:grid-cols-3">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="bg-graphite/55 px-5 py-4 backdrop-blur-sm">
              <dt className="text-[0.65rem] font-semibold tracking-[0.18em] text-primary-foreground/55 uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-primary-foreground/90">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/** Decorative instrumentation axis: slow-moving flow path plus measurement ticks. */
function AxisMarks() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-30"
      viewBox="0 0 1440 800"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="oklch(0.8 0.09 255)" strokeWidth="1.1">
        <path className="flow-line" d="M-40 220 C 340 120, 620 340, 980 230 S 1360 160, 1520 250" />
        <path
          className="flow-line"
          style={{ animationDelay: "-9s" }}
          d="M-40 560 C 300 470, 660 690, 1010 570 S 1370 520, 1520 590"
        />
      </g>
    </svg>
  );
}
