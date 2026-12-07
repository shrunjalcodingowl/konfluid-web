import logo from "@/assets/konfluid-logo.webp";
import { COMPANY, NAV_LINKS, SOLUTION_LINKS } from "@/lib/site";
import { Container } from "./Section";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16 sm:py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1fr]">
          <div>
            <img
              src={logo}
              alt="KonFluid Engineers logo"
              width={160}
              height={40}
              loading="lazy"
              className="h-7 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Process instrumentation, lubrication, filtration and pneumatic component solutions for
              industry.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow text-foreground">Navigation</h2>
            <ul className="mt-3 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-foreground">Solutions</h2>
            <ul className="mt-3 space-y-1">
              {SOLUTION_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-foreground">Office</h2>
            <address className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground not-italic">
              <p>
                {COMPANY.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="space-y-1">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex min-h-11 items-center break-all transition-colors hover:text-primary"
                >
                  {COMPANY.email}
                </a>
                <a
                  href={`tel:${COMPANY.phoneHref}`}
                  className="inline-flex min-h-11 items-center transition-colors hover:text-primary"
                >
                  {COMPANY.phone}
                </a>
                <a
                  href="https://konfluid.in"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-primary"
                  rel="noreferrer"
                >
                  {COMPANY.website}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p>Ahmedabad, Gujarat, India</p>
        </div>
      </Container>
    </footer>
  );
}
