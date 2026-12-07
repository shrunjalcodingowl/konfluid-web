import { Mail, MapPin, Phone } from "lucide-react";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { COMPANY } from "@/lib/site";

export function ConnectCta() {
  return (
    <section
      id="connect"
      className="relative isolate overflow-hidden bg-brand-gradient py-20 sm:py-28"
    >
      <div className="tech-grid-invert pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-30"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="oklch(1 0 0 / 0.5)" strokeWidth="1.2">
          <path className="flow-line" d="M-40 200 C 300 110, 620 340, 960 220 S 1350 150, 1520 260" />
          <path
            className="flow-line"
            style={{ animationDelay: "-8s" }}
            d="M-40 440 C 320 360, 640 560, 980 440 S 1360 400, 1520 480"
          />
        </g>
      </svg>

      <Container className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow flex items-center gap-3 text-primary-foreground/70">
            <span className="h-px w-8 bg-primary-foreground/50" aria-hidden="true" />
            Connect with KonFluid
          </p>
          <h2 className="mt-5 text-3xl leading-[1.1] font-semibold text-primary-foreground sm:text-4xl lg:text-[2.9rem]">
            Have a Process Challenge? Let's Talk.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            Share your flow, pressure, level, lubrication, filtration or pneumatic requirement and
            our team will help work out what fits the application.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ActionLink href={`mailto:${COMPANY.email}`} variant="solidLight" size="lg">
              Talk to an Expert
            </ActionLink>
            <ActionLink href="/#contact" variant="ghostLight" size="lg">
              Contact Us
            </ActionLink>
          </div>
        </div>

        <ul className="space-y-px bg-primary-foreground/15">
          <li>
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-4 bg-primary-dark/40 px-6 py-5 text-primary-foreground transition-colors duration-200 hover:bg-primary-dark/70"
            >
              <Mail className="h-5 w-5 shrink-0 text-primary-foreground/70" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-xs tracking-[0.16em] text-primary-foreground/60 uppercase">
                  Email
                </span>
                <span className="block truncate text-base font-semibold">{COMPANY.email}</span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={`tel:${COMPANY.phoneHref}`}
              className="flex items-center gap-4 bg-primary-dark/40 px-6 py-5 text-primary-foreground transition-colors duration-200 hover:bg-primary-dark/70"
            >
              <Phone className="h-5 w-5 shrink-0 text-primary-foreground/70" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-xs tracking-[0.16em] text-primary-foreground/60 uppercase">
                  Phone
                </span>
                <span className="block truncate text-base font-semibold">{COMPANY.phone}</span>
              </span>
            </a>
          </li>
          <li>
            <address className="flex items-start gap-4 bg-primary-dark/40 px-6 py-5 text-primary-foreground not-italic">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary-foreground/70" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-xs tracking-[0.16em] text-primary-foreground/60 uppercase">
                  Office
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-primary-foreground/85">
                  {COMPANY.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </span>
            </address>
          </li>
        </ul>
      </Container>
    </section>
  );
}
