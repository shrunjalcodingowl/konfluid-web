import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PARTNERS, SOLUTION_AREAS } from "@/lib/partners";

const CENTER = 300;
const PARTNER_RADIUS = 150;
const AREA_RADIUS = 250;

/** Places n items evenly around a circle, starting at the top. */
function ring(count: number, radius: number) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    return { x: CENTER + radius * Math.cos(angle), y: CENTER + radius * Math.sin(angle) };
  });
}

export function EcosystemMap() {
  const partnerPoints = ring(PARTNERS.length, PARTNER_RADIUS);
  const areaPoints = ring(SOLUTION_AREAS.length, AREA_RADIUS);

  return (
    <section id="ecosystem-map" className="relative overflow-hidden bg-graphite py-20 sm:py-28">
      <div
        className="tech-grid-invert pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(70%_70%_at_50%_45%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            align="center"
            tone="dark"
            eyebrow="Connected by Technology"
            title="One Ecosystem, Many Process Requirements"
            description="KonFluid sits at the centre of a technology ecosystem that reaches across the solution areas documented in its portfolio."
          />
        </Reveal>

        <Reveal delay={140} className="mx-auto mt-14 max-w-[640px]">
          <svg
            viewBox="0 0 600 600"
            className="h-auto w-full"
            role="img"
            aria-label="Ecosystem diagram: KonFluid Engineers at the centre, ten technology partners around it, and seven solution areas in an outer ring"
          >
            <g fill="none" stroke="oklch(1 0 0 / 12%)">
              <circle cx={CENTER} cy={CENTER} r={PARTNER_RADIUS} />
              <circle cx={CENTER} cy={CENTER} r={AREA_RADIUS} />
            </g>

            <g stroke="oklch(0.7 0.11 255 / 45%)" strokeWidth="1" fill="none">
              {partnerPoints.map((p, i) => (
                <line
                  key={`spoke-${i}`}
                  x1={CENTER}
                  y1={CENTER}
                  x2={p.x}
                  y2={p.y}
                  className="flow-line"
                  style={{ animationDelay: `${-i * 1.6}s` }}
                />
              ))}
            </g>

            {areaPoints.map((p, i) => (
              <g key={`area-${i}`}>
                <circle cx={p.x} cy={p.y} r="4" fill="oklch(0.8 0.09 255 / 70%)" />
                <text
                  x={p.x}
                  y={p.y + (p.y < CENTER ? -14 : 20)}
                  textAnchor="middle"
                  fontSize="19"
                  fontWeight="600"
                  fill="oklch(1 0 0 / 62%)"
                  fontFamily="var(--font-sans)"
                >
                  {SOLUTION_AREAS[i]}
                </text>
              </g>
            ))}

            {partnerPoints.map((p, i) => (
              <g key={`partner-${i}`}>
                <circle cx={p.x} cy={p.y} r="7" fill="oklch(0.15 0.018 255)" stroke="oklch(0.7 0.11 255 / 70%)" />
                <text
                  x={p.x}
                  y={p.y + (p.y < CENTER ? -16 : 24)}
                  textAnchor="middle"
                  fontSize="17"
                  fontWeight="600"
                  fill="oklch(1 0 0 / 78%)"
                  fontFamily="var(--font-sans)"
                >
                  {PARTNERS[i]!.mark}
                </text>
              </g>
            ))}

            <g>
              <circle cx={CENTER} cy={CENTER} r="66" fill="oklch(0.478 0.133 256.5)" />
              <text
                x={CENTER}
                y={CENTER - 4}
                textAnchor="middle"
                fontSize="17"
                fontWeight="700"
                fill="oklch(0.99 0 0)"
                fontFamily="var(--font-display)"
              >
                KonFluid
              </text>
              <text
                x={CENTER}
                y={CENTER + 16}
                textAnchor="middle"
                fontSize="12"
                fill="oklch(0.99 0 0 / 78%)"
                fontFamily="var(--font-sans)"
              >
                Engineers
              </text>
            </g>
          </svg>
        </Reveal>

        <Reveal delay={200} className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-sm leading-relaxed text-primary-foreground/65">
            The diagram represents the ecosystem as presented in KonFluid's company material. It
            does not imply a specific commercial arrangement with any brand shown.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
