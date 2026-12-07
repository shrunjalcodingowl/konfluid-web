import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { COMPANY, MAP_DIRECTIONS_URL, WHATSAPP_URL } from "@/lib/site";

const OPTIONS = [
  {
    icon: Phone,
    label: "Call us",
    value: COMPANY.phone,
    cta: "Call KonFluid",
    href: `tel:${COMPANY.phoneHref}`,
    external: false,
  },
  {
    icon: Mail,
    label: "Email us",
    value: COMPANY.email,
    cta: "Send an Email",
    href: `mailto:${COMPANY.email}`,
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: COMPANY.phone,
    cta: "Chat on WhatsApp",
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: "FF 22, Amrapali Axiom, Near Ambli Bopal Junction, Ahmedabad, 380058, Gujarat, India",
    cta: "Get Directions",
    href: MAP_DIRECTIONS_URL,
    external: true,
  },
] as const;

export function DirectContact() {
  return (
    <section id="direct" className="bg-background py-16 sm:py-20">
      <Container>
        <ul className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {OPTIONS.map((option, i) => (
            <li key={option.label} className="flex bg-background">
              <Reveal delay={i * 80} className="flex w-full">
                <a
                  href={option.href}
                  {...(option.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full w-full flex-1 cursor-pointer flex-col gap-4 bg-background p-6 transition-colors duration-300 hover:bg-secondary focus-visible:bg-secondary sm:p-7"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-border bg-secondary text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
                    <option.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="block text-[0.65rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                    {option.label}
                  </span>
                  <span className="block text-sm leading-relaxed font-semibold break-words text-foreground">
                    {option.value}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
                    {option.cta}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
