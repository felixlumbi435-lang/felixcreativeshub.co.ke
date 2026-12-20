import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, MessageCircle, Phone } from "lucide-react";
import { SITE, whatsappLink, telLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import fchLogo from "@/assets/felix-creative-hub-logo.png.asset.json";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "glass shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 md:h-20">
          <Link to="/" className="group flex items-center gap-3">
            <img
              src={fchLogo.url}
              alt="Felix Creative Hub logo"
              className="h-10 w-auto transition-transform duration-500 group-hover:scale-105 md:h-14"
              width={227}
              height={127}
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  pathname === item.to
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_color-mix(in_oklab,var(--color-primary)_70%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={telLink()}
              aria-label={`Call ${SITE.phoneDisplay}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Phone className="h-4 w-4" />
              Call
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/60 text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-background/95 backdrop-blur-xl transition-all duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="relative mt-24 flex flex-col items-center gap-2 px-6">
          {NAV.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              style={{ transitionDelay: `${i * 60}ms` }}
              className={cn(
                "w-full max-w-sm rounded-2xl px-6 py-4 text-center font-display text-2xl font-semibold transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                pathname === item.to
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-12 w-full max-w-sm items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp — {SITE.phoneDisplay}
          </a>
          <a
            href={telLink()}
            className="mt-2 inline-flex min-h-12 w-full max-w-sm items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-6 py-4 font-semibold text-foreground"
          >
            <Phone className="h-5 w-5" />
            Call {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}
