import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { FLOW_APPLICATIONS } from "@/lib/flow";

export function FlowApplications() {
  return (
    <section className="relative overflow-hidden bg-secondary py-20 sm:py-28">
      <div
        className="tech-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(75%_60%_at_50%_30%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Applications"
            title={
              <>
                Different Processes.
                <span className="block text-muted-foreground">
                  Different Flow Measurement Needs.
                </span>
              </>
            }
            description="Each requirement below maps only to the flow measurement formats documented for it."
          />
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FLOW_APPLICATIONS.map((application, index) => (
            <li key={application.title} className="bg-background">
              <Reveal delay={index * 70} className="flex h-full flex-col p-6 sm:p-7">
                <span
                  className="font-display text-xs font-semibold tracking-widest text-primary/45"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{application.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {application.body}
                </p>
                <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed font-semibold tracking-[0.08em] text-primary uppercase">
                  {application.from.join(" · ")}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
