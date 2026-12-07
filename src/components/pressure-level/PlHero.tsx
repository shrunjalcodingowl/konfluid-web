import heroImage from "@/assets/pl-hero.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { PL_SOLUTIONS } from "@/lib/pressure-level";

export function PlHero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[74svh] items-end overflow-hidden bg-graphite pt-28 pb-14 sm:pb-20"
    >
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={heroImage}
          alt="Process vessel with pressure transmitters and digital instrumentation under blue industrial lighting"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="hero-drift h-full w-full object-cover"
        />
      </div>

      <div
        className="absolute inset-0 -z-20 bg-[linear-gradient(102deg,oklch(0.15_0.018_255/0.96)_0%,oklch(0.17_0.022_255/0.86)_50%,oklch(0.3_0.09_255/0.58)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(56%_58%_at_24%_30%,oklch(0.6_0.14_255/0.3)_0%,transparent_70%),linear-gradient(to_top,oklch(0.13_0.015_255/0.96)_0%,transparent_54%)]"
        aria-hidden="true"
      />
      <div
        className="tech-grid-invert pointer-events-none absolute inset-0 -z-10 opacity-25 [mask-image:radial-gradient(80%_70%_at_30%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <GaugeArc />

      <Container className="relative">
        <p className="eyebrow flex animate-[fade-in_0.7s_ease-out_0.15s_both] items-center gap-3 text-primary-foreground/70">
          <span className="h-px w-10 bg-primary-light/70" aria-hidden="true" />
          Pressure &amp; Level
        </p>

        <h1 className="mt-6 max-w-4xl animate-[fade-in_0.9s_ease-out_0.28s_both] text-[2.05rem] leading-[1.07] font-semibold text-primary-foreground sm:text-[3rem] lg:text-[3.9rem]">
          Measure Pressure. Monitor Level.
          <span className="block text-primary-foreground/65">Control With Confidence.</span>
        </h1>

        <p className="mt-7 max-w-2xl animate-[fade-in_0.9s_ease-out_0.42s_both] text-base leading-relaxed text-primary-foreground/78 sm:text-lg">
          KonFluid supplies pressure and level measurement solutions for industrial process
          requirements — flush diaphragm pressure transmitters, float-type level switches and
          sensors, and service and mounting valves that keep instrumentation accessible.
        </p>

        <div className="mt-10 flex animate-[fade-in_0.9s_ease-out_0.55s_both] flex-col gap-3 sm:flex-row sm:items-center">
          <ActionLink href="/contact#enquiry" variant="solidLight" size="lg">
            Discuss Your Application
          </ActionLink>
          <ActionLink href="#explorer" variant="ghostLight" size="lg">
            Explore Solutions
          </ActionLink>
        </div>

        <ul
          className="mt-12 flex animate-[fade-in_1s_ease-out_0.7s_both] flex-wrap gap-x-5 gap-y-2 border-t border-primary-foreground/12 pt-6 sm:mt-14"
          aria-label="Pressure and level solution groups"
        >
          {PL_SOLUTIONS.map((solution) => (
            <li
              key={solution.id}
              className="text-[0.72rem] font-semibold tracking-[0.14em] text-primary-foreground/60 uppercase"
            >
              {solution.shortName}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Decorative gauge arc and graduation marks suggesting pressure indication. */
function GaugeArc() {
  return (
    <svg
      className="pointer-events-none absolute top-1/2 right-[-8%] -z-10 hidden h-[520px] w-[520px] -translate-y-1/2 opacity-35 lg:block"
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="100" cy="100" r="86" fill="none" stroke="oklch(0.8 0.09 255 / 0.35)" strokeWidth="0.6" />
      <circle
        cx="100"
        cy="100"
        r="68"
        fill="none"
        stroke="oklch(0.8 0.09 255 / 0.55)"
        strokeWidth="1"
        strokeDasharray="214 320"
        strokeLinecap="round"
        transform="rotate(135 100 100)"
      />
      {Array.from({ length: 25 }).map((_, i) => {
        const angle = (135 + i * (270 / 24)) * (Math.PI / 180);
        const long = i % 4 === 0;
        const r1 = 74;
        const r2 = long ? 84 : 79;
        return (
          <line
            key={i}
            x1={100 + r1 * Math.cos(angle)}
            y1={100 + r1 * Math.sin(angle)}
            x2={100 + r2 * Math.cos(angle)}
            y2={100 + r2 * Math.sin(angle)}
            stroke="oklch(0.85 0.06 255 / 0.5)"
            strokeWidth={long ? 1.1 : 0.6}
          />
        );
      })}
    </svg>
  );
}
