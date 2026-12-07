import { MessageCircle, Phone } from "lucide-react";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { COMPANY, WHATSAPP_URL } from "@/lib/site";

export function QuickConnect() {
  return (
    <section className="relative isolate overflow-hidden bg-graphite py-14 sm:py-16">
      <div className="tech-grid-invert pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_15%_50%,oklch(0.4_0.12_255/0.55)_0%,transparent_70%)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-primary-foreground sm:text-3xl">
              Prefer a Quick Conversation?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
              Connect directly with KonFluid for your industrial process requirements.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <ActionLink
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="solidLight"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </ActionLink>
            <ActionLink href={`tel:${COMPANY.phoneHref}`} variant="ghostLight" size="lg">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {COMPANY.phone}
            </ActionLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
