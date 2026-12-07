import heroImage from "@/assets/filt-hero.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { FILT_SOLUTIONS } from "@/lib/filtration";

export function FiltHero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[74svh] items-end overflow-hidden bg-graphite pt-28 pb-14 sm:pb-20"
    >
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={heroImage}
          alt="Stainless steel filtration vessels and an oil mist separator on an industrial lube oil skid"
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
      <SeparationLines />

      <Container className="relative">
        <p className="eyebrow flex animate-[fade-in_0.7s_ease-out_0.15s_both] items-center gap-3 text-primary-foreground/70">
          <span className="h-px w-10 bg-primary-light/70" aria-hidden="true" />
          Filtration Solutions
        </p>

        <h1 className="mt-6 max-w-4xl animate-[fade-in_0.9s_ease-out_0.28s_both] text-[2.05rem] leading-[1.07] font-semibold text-primary-foreground sm:text-[3rem] lg:text-[3.9rem]">
          Cleaner Processes.
          <span className="block text-primary-foreground/65">Smarter Filtration.</span>
        </h1>

        <p className="mt-7 max-w-2xl animate-[fade-in_0.9s_ease-out_0.42s_both] text-base leading-relaxed text-primary-foreground/78 sm:text-lg">
          KonFluid supplies industrial filtration for oil, liquid and gas duties — oil mist
          separators for lube oil units and coalescing filters for liquid or gas filtration.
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
          aria-label="Filtration solution groups"
        >
          {FILT_SOLUTIONS.map((solution) => (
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

/** Decorative separation motif: a mixed stream resolving into a cleaner outlet. */
function SeparationLines() {
  return (
    <svg
      className="pointer-events-none absolute top-1/2 right-[-6%] -z-10 hidden h-[520px] w-[560px] -translate-y-1/2 opacity-35 lg:block"
      viewBox="0 0 280 260"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="oklch(0.85 0.06 255 / 0.45)" strokeWidth="1">
        <path className="flow-line" d="M10 130 H80" />
        <path d="M120 130 H262" />
        <path d="M120 130 C 160 100, 200 92, 250 88" />
        <path d="M120 130 C 160 160, 200 168, 250 172" />
      </g>
      <rect
        x="80"
        y="98"
        width="40"
        height="64"
        fill="none"
        stroke="oklch(0.85 0.06 255 / 0.65)"
        strokeWidth="1.1"
      />
      {[108, 120, 132, 144, 152].map((y) => (
        <line
          key={y}
          x1="86"
          y1={y}
          x2="114"
          y2={y}
          stroke="oklch(0.85 0.06 255 / 0.35)"
          strokeWidth="0.8"
        />
      ))}
      {[20, 40, 60].map((x) => (
        <circle key={x} cx={x} cy="130" r="2.4" fill="oklch(0.85 0.06 255 / 0.5)" />
      ))}
    </svg>
  );
}
