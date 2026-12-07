import heroImage from "@/assets/industries-hero.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { INDUSTRIES } from "@/lib/industries";

export function IndustriesHero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[76svh] items-end overflow-hidden bg-graphite pt-28 pb-14 sm:pb-20"
    >
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={heroImage}
          alt="Process plant pipework with flow instrumentation under deep blue light"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="hero-drift h-full w-full object-cover"
        />
      </div>

      <div
        className="absolute inset-0 -z-20 bg-[linear-gradient(105deg,oklch(0.15_0.018_255/0.95)_0%,oklch(0.17_0.022_255/0.86)_50%,oklch(0.3_0.09_255/0.62)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(60%_60%_at_20%_25%,oklch(0.6_0.14_255/0.28)_0%,transparent_70%),linear-gradient(to_top,oklch(0.13_0.015_255/0.96)_0%,transparent_52%)]"
        aria-hidden="true"
      />
      <div
        className="tech-grid-invert pointer-events-none absolute inset-0 -z-10 opacity-25 [mask-image:radial-gradient(80%_70%_at_30%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <ProcessLines />

      <Container className="relative">
        <p className="eyebrow flex animate-[fade-in_0.7s_ease-out_0.15s_both] items-center gap-3 text-primary-foreground/70">
          <span className="h-px w-10 bg-primary-light/70" aria-hidden="true" />
          Industries We Serve
        </p>

        <h1 className="mt-6 max-w-4xl animate-[fade-in_0.9s_ease-out_0.28s_both] text-[2.05rem] leading-[1.07] font-semibold text-primary-foreground sm:text-[3rem] lg:text-[3.9rem]">
          Solutions Designed
          <span className="block text-primary-foreground/65">Around Industrial Reality</span>
        </h1>

        <p className="mt-7 max-w-2xl animate-[fade-in_0.9s_ease-out_0.42s_both] text-base leading-relaxed text-primary-foreground/78 sm:text-lg">
          KonFluid Engineers supports process instrumentation, lubrication, filtration and
          pneumatic requirements across eight industrial environments — each with its own media,
          duty and service conditions.
        </p>

        <div className="mt-10 flex animate-[fade-in_0.9s_ease-out_0.55s_both] flex-col gap-3 sm:flex-row sm:items-center">
          <ActionLink href="#explorer" variant="solidLight" size="lg">
            Explore Industries
          </ActionLink>
          <ActionLink href="/contact" variant="ghostLight" size="lg">
            Talk to an Expert
          </ActionLink>
        </div>

        <ul
          className="mt-12 flex animate-[fade-in_1s_ease-out_0.7s_both] flex-wrap gap-x-5 gap-y-2 border-t border-primary-foreground/12 pt-6 sm:mt-14"
          aria-label="Industries covered"
        >
          {INDUSTRIES.map((industry) => (
            <li
              key={industry.id}
              className="text-[0.72rem] font-semibold tracking-[0.14em] text-primary-foreground/60 uppercase"
            >
              {industry.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Decorative process-flow paths behind the hero copy. */
function ProcessLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-25"
      viewBox="0 0 1440 800"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="oklch(0.8 0.09 255)" strokeWidth="1.1">
        <path className="flow-line" d="M-40 300 C 360 200, 700 420, 1060 300 S 1380 240, 1520 320" />
        <path
          className="flow-line"
          style={{ animationDelay: "-7s" }}
          d="M-40 620 C 320 540, 680 740, 1040 620 S 1380 580, 1520 650"
        />
      </g>
    </svg>
  );
}
