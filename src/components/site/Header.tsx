import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/konfluid-logo.webp?no-inline";
import { NAV_LINKS, SOLUTION_LINKS } from "@/lib/site";
import { ActionLink } from "./ActionLink";
import { Container } from "./Section";
import { cn } from "@/lib/utils";

export function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSolutionsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <>
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-sm bg-background px-4 py-3 text-sm font-semibold text-foreground shadow-card transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid
            ? "border-b border-border bg-background/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
      <Container className="flex h-18 items-center justify-between gap-4 py-3 lg:h-20">
        {/* Over the hero the brand mark belongs to the hero lockup alone; the header
            takes it over once the page scrolls, so the logo is never shown twice. */}
        <a
          href="/"
          aria-label="KonFluid Engineers home"
          className="relative flex h-8 shrink-0 cursor-pointer items-center rounded-sm"
        >
          {solid ? (
            <img
              src={logo}
              alt="KonFluid Engineers logo"
              width={160}
              height={40}
              className="h-6 w-auto animate-[fade-in_0.35s_ease-out_both] sm:h-7"
            />
          ) : (
            <span className="flex items-center gap-[3px]" aria-hidden="true">
              <span className="block h-6 w-[3px] bg-primary-light/90" />
              <span className="block h-4 w-[3px] bg-primary-foreground/45" />
              <span className="block h-2.5 w-[3px] bg-primary-foreground/25" />
            </span>
          )}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) =>
            link.label === "Products & Solutions" ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setSolutionsOpen(true)}
                onMouseLeave={() => setSolutionsOpen(false)}
              >
                <a
                  href={link.href}
                  aria-expanded={solutionsOpen}
                  aria-haspopup="true"
                  onFocus={() => setSolutionsOpen(true)}
                  onClick={(event) => {
                    event.preventDefault();
                    setSolutionsOpen((open) => !open);
                  }}
                  className={cn(
                    "flex items-center gap-1.5 rounded-sm px-3 py-2 text-[0.8rem] font-semibold tracking-wide uppercase transition-colors",
                    solid
                      ? "text-graphite hover:text-primary"
                      : "text-primary-foreground/85 hover:text-primary-foreground",
                  )}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <div
                  className={cn(
                    "absolute top-full left-0 w-64 origin-top pt-2 transition-all duration-200",
                    solutionsOpen
                      ? "visible scale-100 opacity-100"
                      : "invisible scale-95 opacity-0",
                  )}
                >
                  <ul className="rounded-sm border border-border bg-card p-2 shadow-card">
                    {SOLUTION_LINKS.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={() => setSolutionsOpen(false)}
                          aria-current={location.pathname === item.href ? "page" : undefined}
                          className="block rounded-sm px-3 py-2.5 text-sm text-graphite transition-colors hover:bg-secondary hover:text-primary"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <a
                key={link.label}
                href={link.href}
                aria-current={location.pathname === link.href ? "page" : undefined}
                className={cn(
                  "rounded-sm px-3 py-2 text-[0.8rem] font-semibold tracking-wide uppercase transition-colors",
                  solid
                    ? "text-graphite hover:text-primary"
                    : "text-primary-foreground/85 hover:text-primary-foreground",
                )}
              >
                {link.label}
              </a>
            ),
          )}
          <ActionLink
            href="/contact"
            variant={solid ? "primary" : "ghostLight"}
            className="ml-3"
          >
            Talk to an Expert
          </ActionLink>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={cn(
            "-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-sm transition-colors lg:hidden",
            solid ? "text-graphite" : "text-primary-foreground",
          )}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <div
        id="mobile-nav"
        hidden={!menuOpen}
        className="overflow-y-auto border-t border-border bg-background lg:hidden"
        style={{ maxHeight: "calc(100dvh - 4.5rem)" }}
      >
        <nav aria-label="Mobile" className="px-5 py-6 sm:px-8">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="border-b border-border last:border-0">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={location.pathname === link.href ? "page" : undefined}
                  className="block py-4 text-base font-semibold text-graphite transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
                {link.label === "Products & Solutions" ? (
                  <ul className="pb-4 pl-4">
                    {SOLUTION_LINKS.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={location.pathname === item.href ? "page" : undefined}
                          className="flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <ActionLink
            href="/contact"
            size="lg"
            className="mt-6 w-full"
            onClick={() => setMenuOpen(false)}
          >
            Talk to an Expert
          </ActionLink>
        </nav>
      </div>
      </header>
    </>
  );
}
