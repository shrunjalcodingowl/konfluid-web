import { useState } from "react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { INDUSTRIES, SOLUTION_AREAS } from "@/lib/industries";
import { cn } from "@/lib/utils";

export function SolutionMatrix() {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <section className="bg-secondary py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Industry to Solution"
            title="One Engineering Approach. Different Process Needs."
            description="A broad view of where KonFluid's solution areas commonly apply. It is an orientation aid, while the right selection always follows the actual duty."
          />
        </Reveal>

        {/* Mobile: per-industry chip lists; the matrix table needs width to read well. */}
        <div className="mt-12 grid gap-px border border-border bg-border lg:hidden">
          {INDUSTRIES.map((industry, index) => (
            <Reveal key={industry.id} delay={Math.min(index * 50, 200)} className="bg-background p-5">
              <h3 className="text-sm font-semibold text-foreground">{industry.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {industry.areas.map((area) => (
                  <li
                    key={area}
                    className="border border-border-strong/50 px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-primary uppercase"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} className="mt-12 hidden lg:block">
          <div className="overflow-x-auto border border-border bg-background">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">
                Broad relationship between industries served by KonFluid Engineers and its solution
                areas
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="border-b border-border px-5 py-4 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    Industry
                  </th>
                  {SOLUTION_AREAS.map((area) => (
                    <th
                      key={area}
                      scope="col"
                      onMouseEnter={() => setHover(area)}
                      onMouseLeave={() => setHover(null)}
                      className={cn(
                        "border-b border-border px-3 py-4 text-center text-[0.7rem] font-semibold tracking-[0.1em] uppercase transition-colors",
                        hover === area ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {area}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {INDUSTRIES.map((industry) => (
                  <tr key={industry.id} className="group">
                    <th
                      scope="row"
                      className="border-b border-border px-5 py-4 text-sm font-semibold text-foreground transition-colors group-hover:text-primary"
                    >
                      {industry.name}
                    </th>
                    {SOLUTION_AREAS.map((area) => {
                      const on = (industry.areas as readonly string[]).includes(area);
                      return (
                        <td key={area} className="border-b border-border px-3 py-4 text-center">
                          <span
                            className={cn(
                              "mx-auto block h-2.5 w-2.5 rounded-full transition-all duration-300",
                              on
                                ? "bg-primary group-hover:scale-125"
                                : "bg-border-strong/40",
                              on && hover === area && "scale-150",
                            )}
                            aria-hidden="true"
                          />
                          <span className="sr-only">
                            {on ? `${area} commonly relevant` : `${area} not highlighted`}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Filled markers indicate solution areas commonly associated with the industry.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
