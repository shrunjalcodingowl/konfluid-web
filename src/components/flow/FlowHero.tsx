import heroImage from "@/assets/flow-hero.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { FLOW_CATEGORIES } from "@/lib/flow";

export function FlowHero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[74svh] items-end overflow-hidden bg-graphite pt-28 pb-14 sm:pb-20"
    >
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={heroImage}
          alt="Stainless steel process pipework with flow and pressure instrumentation under blue light"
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
      <FlowLines />
      <MeasurementScale />

      <Container className="relative">
        <p className="eyebrow flex animate-[fade-in_0.7s_ease-out_0.15s_both] items-center gap-3 text-primary-foreground/70">
          <span className="h-px w-10 bg-primary-light/70" aria-hidden="true" />
          Flow Measurement
        </p>

        <h1 className="mt-6 max-w-4xl animate-[fade-in_0.9s_ease-out_0.28s_both] text-[2.05rem] leading-[1.07] font-semibold text-primary-foreground sm:text-[3rem] lg:text-[3.9rem]">
          Measure Flow With
          <span className="block text-primary-foreground/65">Greater Confidence</span>
        </h1>

        <p className="mt-7 max-w-2xl animate-[fade-in_0.9s_ease-out_0.42s_both] text-base leading-relaxed text-primary-foreground/78 sm:text-lg">
          KonFluid supplies flow measurement and flow indication solutions for gases, liquids, oil
          and selected industrial process duties — from simple visual indication to smart meters
          with signal output.
        </p>

        <div className="mt-10 flex animate-[fade-in_0.9s_ease-out_0.55s_both] flex-col gap-3 sm:flex-row sm:items-center">
          <ActionLink href="#explorer" variant="solidLight" size="lg">
            Explore Flow Solutions
          </ActionLink>
          <ActionLink href="/contact" variant="ghostLight" size="lg">
            Discuss Your Application
          </ActionLink>
        </div>

        <ul
          className="mt-12 flex animate-[fade-in_1s_ease-out_0.7s_both] flex-wrap gap-x-5 gap-y-2 border-t border-primary-foreground/12 pt-6 sm:mt-14"
          aria-label="Flow measurement categories"
        >
          {FLOW_CATEGORIES.map((category) => (
            <li
              key={category.id}
              className="text-[0.72rem] font-semibold tracking-[0.14em] text-primary-foreground/60 uppercase"
            >
              {category.shortName}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Decorative flowing stream lines suggesting movement through a pipeline. */
function FlowLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-30"
      viewBox="0 0 1440 800"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="oklch(0.8 0.09 255)" strokeWidth="1.1">
        <path className="flow-line" d="M-40 220 C 360 160, 700 330, 1080 230 S 1380 190, 1520 250" />
        <path
          className="flow-line"
          style={{ animationDelay: "-7s" }}
          d="M-40 300 C 360 240, 700 410, 1080 310 S 1380 270, 1520 330"
        />
        <path
          className="flow-line"
          style={{ animationDelay: "-13s" }}
          d="M-40 600 C 340 540, 660 720, 1020 600 S 1380 550, 1520 630"
        />
      </g>
    </svg>
  );
}

/** Measurement graduation marks along the right edge of the hero. */
function MeasurementScale() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-4 -z-10 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
    >
      {Array.from({ length: 13 }).map((_, i) => (
        <span
          key={i}
          className="block h-px bg-primary-foreground/30"
          style={{ width: i % 4 === 0 ? "34px" : "16px" }}
        />
      ))}
    </span>
  );
}
