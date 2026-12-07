import { Mail, Phone } from "lucide-react";
import { COMPANY } from "@/lib/site";
import { ActionLink } from "./ActionLink";
import { Container } from "./Section";

export function ContactCta() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-brand-gradient py-20 sm:py-28">
      <div className="tech-grid-invert pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-30"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="oklch(1 0 0 / 0.5)" strokeWidth="1.25">
          <path className="flow-line" d="M-40 180 C 320 90, 560 320, 900 200 S 1340 130, 1520 240" />
          <path
            className="flow-line"
            style={{ animationDelay: "-8s" }}
            d="M-40 420 C 280 340, 620 540, 960 420 S 1350 380, 1520 460"
          />
        </g>
      </svg>

      <Container className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="eyebrow flex items-center gap-3 text-primary-foreground/70">
            <span className="h-px w-8 bg-primary-foreground/50" aria-hidden="true" />
            Consultation
          </p>
          <h2 className="mt-5 text-3xl leading-[1.1] font-semibold text-primary-foreground sm:text-4xl lg:text-[2.9rem]">
            Let's Solve Your Process Challenge.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            Tell us what you need to measure, control, protect or optimize. Our team can help
            identify the right solution for your application.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ActionLink href={`mailto:${COMPANY.email}`} variant="solidLight" size="lg">
              Talk to KonFluid
            </ActionLink>
            <ActionLink href={`tel:${COMPANY.phoneHref}`} variant="ghostLight" size="lg">
              Contact Us
            </ActionLink>
          </div>
        </div>

        <ul className="space-y-px bg-primary-foreground/15">
          <li>
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-4 bg-primary-dark/40 px-6 py-6 text-primary-foreground transition-colors duration-200 hover:bg-primary-dark/70"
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
              className="flex items-center gap-4 bg-primary-dark/40 px-6 py-6 text-primary-foreground transition-colors duration-200 hover:bg-primary-dark/70"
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
        </ul>
      </Container>
    </section>
  );
}
