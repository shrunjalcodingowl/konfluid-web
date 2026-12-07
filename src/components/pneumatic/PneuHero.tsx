import heroImage from "@/assets/pneu-hero.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";

export function PneuHero() {
  return (
    <section id="top" className="relative isolate flex min-h-[76svh] items-end overflow-hidden bg-graphite pt-28 pb-14 sm:pb-20">
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img src={heroImage} alt="Pneumatic cylinder, valve manifold and blue air lines on automated industrial machinery" width={1920} height={1088} fetchPriority="high" className="hero-drift h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,oklch(0.14_0.02_255/0.97)_0%,oklch(0.16_0.025_255/0.88)_48%,oklch(0.27_0.08_255/0.42)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(55%_65%_at_20%_35%,oklch(0.55_0.14_256/0.25)_0%,transparent_72%),linear-gradient(to_top,oklch(0.12_0.015_255/0.95)_0%,transparent_55%)]" aria-hidden="true" />
      <div className="tech-grid-invert pointer-events-none absolute inset-0 -z-10 opacity-20 [mask-image:radial-gradient(75%_70%_at_30%_45%,black,transparent)]" aria-hidden="true" />
      <AirLines />
      <Container className="relative">
        <p className="eyebrow flex animate-[fade-in_0.7s_ease-out_0.15s_both] items-center gap-3 text-primary-foreground/70"><span className="h-px w-10 bg-primary-light/70" aria-hidden="true" />Pneumatic Components</p>
        <h1 className="mt-6 max-w-4xl animate-[fade-in_0.9s_ease-out_0.28s_both] text-[2.05rem] leading-[1.07] font-semibold text-primary-foreground sm:text-[3rem] lg:text-[3.9rem]">Pneumatic Solutions for Smarter <span className="block text-primary-foreground/65">Industrial Motion &amp; Control</span></h1>
        <p className="mt-7 max-w-2xl animate-[fade-in_0.9s_ease-out_0.42s_both] text-base leading-relaxed text-primary-foreground/78 sm:text-lg">KonFluid presents a broad CKD component portfolio spanning pneumatic motion and control, vacuum, auxiliary components, specialized environments and electric actuation.</p>
        <div className="mt-10 flex animate-[fade-in_0.9s_ease-out_0.55s_both] flex-col gap-3 sm:flex-row sm:items-center">
          <ActionLink href="/contact#enquiry" variant="solidLight" size="lg">Discuss Your Application</ActionLink>
          <ActionLink href="#explorer" variant="ghostLight" size="lg">Explore Components</ActionLink>
        </div>
        <ul className="mt-12 flex animate-[fade-in_1s_ease-out_0.7s_both] flex-wrap gap-x-5 gap-y-2 border-t border-primary-foreground/12 pt-6 sm:mt-14" aria-label="Pneumatic portfolio areas">
          {['Motion', 'Control', 'Vacuum', 'Specialized environments', 'Electric actuation'].map((item) => <li key={item} className="text-[0.72rem] font-semibold tracking-[0.14em] text-primary-foreground/60 uppercase">{item}</li>)}
        </ul>
      </Container>
    </section>
  );
}

function AirLines() {
  return <svg className="pointer-events-none absolute top-1/2 right-[-3%] -z-10 hidden h-[460px] w-[520px] -translate-y-1/2 opacity-35 lg:block" viewBox="0 0 520 460" aria-hidden="true"><g fill="none" stroke="oklch(0.85 0.06 255 / 0.5)" strokeWidth="1.2"><path className="flow-line" d="M10 230 H125 C175 230 175 135 225 135 H510"/><path className="flow-line" d="M125 230 C175 230 175 325 225 325 H510"/><rect x="225" y="105" width="75" height="60"/><rect x="225" y="295" width="75" height="60"/><path d="M300 135 H365 M300 325 H365"/></g><g fill="oklch(0.85 0.06 255 / 0.55)">{[45,75,105].map((x)=><circle key={x} cx={x} cy="230" r="3"/>)}</g></svg>;
}