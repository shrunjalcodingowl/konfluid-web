import heroImage from "@/assets/partners-hero.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { PARTNERS } from "@/lib/partners";

export function PartnersHero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[74svh] items-end overflow-hidden bg-graphite pt-28 pb-14 sm:pb-20"
    >
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={heroImage}
          alt="Stainless steel process pipework and instrumentation lit in deep blue"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="hero-drift h-full w-full object-cover"
        />
      </div>

      <div
        className="absolute inset-0 -z-20 bg-[linear-gradient(105deg,oklch(0.15_0.018_255/0.96)_0%,oklch(0.17_0.022_255/0.88)_52%,oklch(0.3_0.09_255/0.6)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(58%_58%_at_22%_28%,oklch(0.6_0.14_255/0.3)_0%,transparent_70%),linear-gradient(to_top,oklch(0.13_0.015_255/0.96)_0%,transparent_54%)]"
        aria-hidden="true"
      />
      <div
        className="tech-grid-invert pointer-events-none absolute inset-0 -z-10 opacity-25 [mask-image:radial-gradient(80%_70%_at_30%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <EcosystemLines />

      <Container className="relative">
        <p className="eyebrow flex animate-[fade-in_0.7s_ease-out_0.15s_both] items-center gap-3 text-primary-foreground/70">
          <span className="h-px w-10 bg-primary-light/70" aria-hidden="true" />
          Technology Partners
        </p>

        <h1 className="mt-6 max-w-4xl animate-[fade-in_0.9s_ease-out_0.28s_both] text-[2.05rem] leading-[1.07] font-semibold text-primary-foreground sm:text-[3rem] lg:text-[3.9rem]">
          Technology That
          <span className="block text-primary-foreground/65">Strengthens Every Solution</span>
        </h1>

        <p className="mt-7 max-w-2xl animate-[fade-in_0.9s_ease-out_0.42s_both] text-base leading-relaxed text-primary-foreground/78 sm:text-lg">
          KonFluid's solution portfolio is supported by the technology brands presented in its
          company material — each contributing capability to a part of the process picture.
        </p>

        <div className="mt-10 flex animate-[fade-in_0.9s_ease-out_0.55s_both] flex-col gap-3 sm:flex-row sm:items-center">
          <ActionLink href="#showcase" variant="solidLight" size="lg">
            Explore the Ecosystem
          </ActionLink>
          <ActionLink href="/contact" variant="ghostLight" size="lg">
            Talk to an Expert
          </ActionLink>
        </div>

        <ul
          className="mt-12 flex animate-[fade-in_1s_ease-out_0.7s_both] flex-wrap gap-x-5 gap-y-2 border-t border-primary-foreground/12 pt-6 sm:mt-14"
          aria-label="Technology partners represented"
        >
          {PARTNERS.map((partner) => (
            <li
              key={partner.id}
              className="text-[0.72rem] font-semibold tracking-[0.14em] text-primary-foreground/60 uppercase"
            >
              {partner.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Decorative connection paths suggesting an interconnected technology ecosystem. */
function EcosystemLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-25"
      viewBox="0 0 1440 800"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="oklch(0.8 0.09 255)" strokeWidth="1.1">
        <path className="flow-line" d="M-40 250 C 380 180, 700 380, 1080 260 S 1380 210, 1520 290" />
        <path
          className="flow-line"
          style={{ animationDelay: "-9s" }}
          d="M-40 560 C 340 500, 660 700, 1020 570 S 1380 520, 1520 600"
        />
      </g>
    </svg>
  );
}
