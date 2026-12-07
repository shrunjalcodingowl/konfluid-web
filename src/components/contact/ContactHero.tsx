import { Mail, MessageCircle, Phone } from "lucide-react";
import contactHero from "@/assets/contact-hero.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { COMPANY, WHATSAPP_URL } from "@/lib/site";

export function ContactHero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[62svh] items-end overflow-hidden bg-graphite pt-28 pb-14 sm:pb-20"
    >
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={contactHero}
          alt="Row of stainless steel pressure gauges on an industrial instrument panel"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="hero-drift h-full w-full object-cover"
        />
      </div>

      <div
        className="absolute inset-0 -z-20 bg-[linear-gradient(105deg,oklch(0.16_0.02_255/0.95)_0%,oklch(0.17_0.022_255/0.88)_50%,oklch(0.3_0.09_255/0.62)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(60%_60%_at_18%_25%,oklch(0.6_0.14_255/0.3)_0%,transparent_65%),linear-gradient(to_top,oklch(0.13_0.015_255/0.95)_0%,transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="tech-grid-invert pointer-events-none absolute inset-0 -z-10 opacity-25 [mask-image:radial-gradient(75%_70%_at_25%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-25"
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="oklch(0.8 0.09 255)" strokeWidth="1.1">
          <path className="flow-line" d="M-40 250 C 320 160, 640 380, 1000 260 S 1370 200, 1520 290" />
          <path
            className="flow-line"
            style={{ animationDelay: "-9s" }}
            d="M-40 520 C 300 440, 660 640, 1020 520 S 1380 470, 1520 540"
          />
        </g>
      </svg>

      <Container className="relative">
        <p className="eyebrow flex animate-[fade-in_0.7s_ease-out_0.15s_both] items-center gap-3 text-primary-foreground/70">
          <span className="h-px w-10 bg-primary-light/70" aria-hidden="true" />
          Contact KonFluid
        </p>

        <h1 className="mt-6 max-w-3xl animate-[fade-in_0.9s_ease-out_0.28s_both] text-[2rem] leading-[1.08] font-semibold text-primary-foreground sm:text-[2.9rem] lg:text-[3.6rem]">
          Let&apos;s Talk About Your
          <span className="block text-primary-foreground/65">Process Requirements</span>
        </h1>

        <p className="mt-6 max-w-2xl animate-[fade-in_0.9s_ease-out_0.42s_both] text-base leading-relaxed text-primary-foreground/78 sm:text-lg">
          Reach the KonFluid Engineers team in Ahmedabad about flow, pressure, level, lubrication,
          filtration, pneumatic and related industrial process requirements.
        </p>

        <div className="mt-9 flex animate-[fade-in_0.9s_ease-out_0.55s_both] flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <ActionLink href={`tel:${COMPANY.phoneHref}`} variant="solidLight" size="lg">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call KonFluid
          </ActionLink>
          <ActionLink href={`mailto:${COMPANY.email}`} variant="ghostLight" size="lg">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send an Email
          </ActionLink>
          <ActionLink
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghostLight"
            size="lg"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp
          </ActionLink>
        </div>
      </Container>
    </section>
  );
}
