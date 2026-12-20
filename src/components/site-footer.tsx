import { Link } from "@tanstack/react-router";
import {
  Instagram,
  Facebook,
  Twitter,
  Music2,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { SITE, SOCIALS, whatsappLink, telLink } from "@/lib/site";
import { SERVICES } from "@/lib/site";
import fchLogo from "@/assets/felix-creative-hub-logo.png.asset.json";

const SOCIAL_ICONS = [Instagram, Facebook, Music2, Twitter];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-card/40">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img
                src={fchLogo.url}
                alt="Felix Creative Hub logo"
                className="h-12 w-auto"
                width={227}
                height={127}
                loading="lazy"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Print, design, branding and digital services for businesses in Nairobi, Kenya.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map((social, i) => {
                const Icon = SOCIAL_ICONS[i] ?? Instagram;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/60 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-foreground">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {(
                [
                  { label: "Home", to: "/" },
                  { label: "Services", to: "/services" },
                  { label: "Portfolio", to: "/portfolio" },
                  { label: "About Us", to: "/about" },
                  { label: "Contact", to: "/contact" },
                ] as const
              ).map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-foreground">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-foreground">
              Get In Touch
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  {SITE.location}
                </span>
              </li>
              <li>
                <a
                  href={telLink()}
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                >
                  <MessageCircle className="h-4 w-4 text-primary" />
                  WhatsApp: {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights
            reserved.
          </p>
          <p className="tracking-[0.2em] uppercase">
            Design · Print · Digital · {SITE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
