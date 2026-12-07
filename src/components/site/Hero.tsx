import heroImage from "@/assets/hero-plant.jpg";
import logo from "@/assets/konfluid-logo.webp?no-inline";
import { ActionLink } from "./ActionLink";
import { Container } from "./Section";

const HERO_MARKERS = [
  "Flow & Level",
  "Pressure",
  "Lubrication",
  "Filtration",
  "Pneumatics",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-graphite pt-28 pb-14 sm:pb-20"
    >
      {/* Base industrial imagery with slow cinematic drift */}
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={heroImage}
          alt="Stainless steel process piping with flow meters and pressure instrumentation in an industrial plant"
          width={1920}
          height={1200}
          fetchPriority="high"
          className="hero-drift h-full w-full object-cover"
        />
      </div>

      {/* Deep navy tonal environment */}
      <div
        className="absolute inset-0 -z-20 bg-[linear-gradient(105deg,oklch(0.16_0.02_255/0.97)_0%,oklch(0.18_0.025_255/0.9)_42%,oklch(0.3_0.09_255/0.72)_100%)]"
        aria-hidden="true"
      />
      {/* Controlled lighting: soft blue wash from upper left, depth at the base */}
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(70%_55%_at_12%_18%,oklch(0.6_0.14_255/0.3)_0%,transparent_65%),linear-gradient(to_top,oklch(0.13_0.015_255/0.92)_0%,transparent_45%)]"
        aria-hidden="true"
      />
      <div className="tech-grid-invert pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(80%_70%_at_25%_40%,black,transparent)]" aria-hidden="true" />
      <FlowLines />
      <MeasureScale />

      <Container className="relative">
        <div className="max-w-3xl">
          {/* Single hero brand lockup: logo held by engineering registration marks, lit by the scene */}
          <div className="brand-in relative inline-block pt-6 pl-6">
            <span
              className="pointer-events-none absolute -inset-x-12 -inset-y-14 -z-10 bg-[radial-gradient(closest-side,oklch(0.66_0.13_255/0.3),transparent_78%)] blur-2xl"
              aria-hidden="true"
            />
            <span
              className="absolute top-0 left-0 h-5 w-5 border-t border-l border-primary-light/60"
              aria-hidden="true"
            />
            <img
              src={logo}
              alt="KonFluid Engineers"
              width={320}
              height={80}
              className="h-10 w-auto drop-shadow-[0_2px_18px_oklch(0.16_0.02_255/0.85)] sm:h-14"
            />
            <div className="mt-4 flex items-center gap-3">
              <span className="h-px w-16 bg-[linear-gradient(to_right,oklch(0.66_0.13_255/0.9),transparent)]" aria-hidden="true" />
              <span className="text-[0.62rem] font-semibold tracking-[0.28em] text-primary-foreground/55 uppercase">
                Engineers
              </span>
              <span className="hidden h-1.5 w-1.5 rotate-45 border border-primary-light/60 sm:block" aria-hidden="true" />
            </div>
          </div>

          <p className="eyebrow mt-9 flex animate-[fade-in_0.6s_ease-out_0.5s_both] items-center gap-3 text-primary-foreground/70">
            <span className="h-px w-10 bg-primary-light/70" aria-hidden="true" />
            Flowing since 2015
          </p>

          <h1 className="mt-6 animate-[fade-in_0.9s_ease-out_0.6s_both] text-[2.1rem] leading-[1.06] font-semibold text-primary-foreground sm:text-[3.2rem] lg:text-[4.15rem]">
            Precision in Every Process.
            <span className="block text-primary-foreground/65">Confidence in Every Flow.</span>
          </h1>

          <p className="mt-7 max-w-2xl animate-[fade-in_0.9s_ease-out_0.75s_both] text-base leading-relaxed text-primary-foreground/78 sm:text-lg">
            KonFluid Engineers delivers process instrumentation, lubrication and industrial
            component solutions built around reliability, measurable performance and the working
            realities of modern plants.
          </p>

          <div className="mt-10 flex animate-[fade-in_0.9s_ease-out_0.9s_both] flex-col gap-3 sm:flex-row sm:items-center">
            <ActionLink href="#solutions" variant="solidLight" size="lg">
              Explore Solutions
            </ActionLink>
            <ActionLink href="#contact" variant="ghostLight" size="lg">
              Talk to an Expert
            </ActionLink>
          </div>
        </div>

        <ul className="mt-12 grid animate-[fade-in_1s_ease-out_1.05s_both] grid-cols-2 gap-px overflow-hidden border border-primary-foreground/12 bg-primary-foreground/12 sm:mt-14 sm:grid-cols-3 lg:grid-cols-5">
          {HERO_MARKERS.map((marker) => (
            <li
              key={marker}
              className="bg-graphite/55 px-4 py-4 text-xs font-semibold tracking-[0.14em] text-primary-foreground/80 uppercase backdrop-blur-sm transition-colors duration-300 hover:bg-primary/35"
            >
              {marker}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Decorative fluid-path overlay reinforcing the flow identity. */
function FlowLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-35"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="oklch(0.78 0.09 255)" strokeWidth="1.25">
        <path className="flow-line" d="M-40 300 C 280 180, 520 420, 820 300 S 1320 200, 1520 320" />
        <path
          className="flow-line"
          style={{ animationDelay: "-6s" }}
          d="M-40 480 C 320 400, 560 620, 900 500 S 1340 420, 1520 520"
        />
        <path
          className="flow-line"
          style={{ animationDelay: "-12s" }}
          d="M-40 660 C 260 600, 620 780, 960 680 S 1350 640, 1520 700"
        />
      </g>
    </svg>
  );
}

/** Instrumentation-inspired measurement scale along the right edge. */
function MeasureScale() {
  const ticks = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div
      className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-24 flex-col justify-center gap-3 pr-6 lg:flex"
      aria-hidden="true"
    >
      {ticks.map((tick) => (
        <span
          key={tick}
          className="ml-auto block h-px bg-primary-foreground/25"
          style={{ width: tick % 4 === 0 ? "3rem" : "1.25rem" }}
        />
      ))}
    </div>
  );
}
