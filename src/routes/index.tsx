import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  MessageCircle,
  Palette,
  Printer,
  Globe,
  Phone,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { Reveal } from "@/components/reveal";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { portfolioQueryOptions } from "@/lib/portfolio";
import { SERVICES, SITE, whatsappLink, telLink } from "@/lib/site";
import heroBg from "@/assets/hero-bg.jpg";
import aboutStudio from "@/assets/about-studio.jpg";

export const Route = createFileRoute("/")({ staticData: { sitemap: true },
  component: Index,
  head: () => ({    links: [{ rel: "canonical", href: "https://felixcreativeshub.co.ke/" }],
    meta: [
      {
        title: "Felix Creative Hub | Design, Print & Digital Services in Nairobi",
      },
      {
        name: "description",
        content:
          "Felix Creative Hub offers catalogues, flyers and brochures, letterheads and business cards, posters, receipt books, banner printing, logo design, branding, video editing, website development, digital marketing and online services in Nairobi, Kenya.",
      },
      { property: "og:title", content: "Felix Creative Hub | Nairobi Design, Print & Digital Services" },
      {
        property: "og:description",
        content:
          "Design, print and digital services for Nairobi businesses. Request a quote by WhatsApp or call 0741 447740.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }, { property: "og:url", content: "https://felixcreativeshub.co.ke/" }, { property: "og:image", content: "https://felixcreativeshub.co.ke/favicon.png" }, { name: "twitter:title", content: "Felix Creative Hub | Nairobi Design, Print & Digital Services" }, { name: "twitter:description", content: "Design, print and digital services in Nairobi: branding, catalogues, flyers, business cards, posters, large format printing and video editing." }, { name: "twitter:image", content: "https://felixcreativeshub.co.ke/favicon.png" },
    ],
  }),
});

function Index() {
  const { data: items } = useSuspenseQuery(portfolioQueryOptions);
  const SERVICE_ICONS = [Printer, Palette, Globe];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* ============ HERO ============ */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <img
          src={heroBg}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="hero-grid absolute inset-0" />
        <div className="animate-pulse-glow absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-primary/25 blur-[120px]" />
        <div className="animate-pulse-glow absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-primary-glow/20 blur-[120px]" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="animate-fade-up glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">
              <Sparkles className="h-3.5 w-3.5" />
              {SITE.name} · {SITE.location} · Design, Print & Digital
            </div>

            <h1
              className="animate-fade-up mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "120ms" }}
            >
              Design, Print & Digital{" "}
              <span className="text-gradient">for Nairobi Businesses.</span>
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
              style={{ animationDelay: "240ms" }}
            >
              {SITE.tagline}
            </p>

            <div
              className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: "360ms" }}
            >
              <a
                href={whatsappLink("Hello Felix Creative Hub! I'd like a quote for my Nairobi business.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-[0_18px_50px_-14px_color-mix(in_oklab,var(--color-primary)_80%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto sm:px-7"
              >
                <MessageCircle className="h-5 w-5" />
                Get a WhatsApp Quote
              </a>
              <a
                href={telLink()}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background/40 px-6 py-3.5 font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-accent/40 sm:w-auto sm:px-7"
              >
                <Phone className="h-4 w-4" />
                Call {SITE.phoneDisplay}
              </a>
              <Link
                to="/portfolio"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background/40 px-6 py-3.5 font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-accent/40 sm:w-auto sm:px-7"
              >
                View Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="animate-fade-in mt-20 hidden items-center gap-2 text-sm text-muted-foreground sm:flex" style={{ animationDelay: "600ms" }}>
            <ChevronDown className="animate-float h-4 w-4 text-primary-glow" />
            Scroll to explore
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section-pad relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
              What We Do
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              Creative Services for <span className="text-gradient">Nairobi Businesses</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              From catalogues, flyers and stationery to logos, websites and digital marketing, get the right creative support in Nairobi, Kenya.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {SERVICES.map((service, i) => {
              const Icon = SERVICE_ICONS[i] ?? Palette;
              return (
                <Reveal key={service.id} delay={i * 120}>
                  <Link
                    to="/services"
                    className="group block h-full rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--color-primary)_45%,transparent)]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary-glow transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {service.blurb}
                    </p>
                    <ul className="mt-5 grid gap-x-3 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                      {service.items.map((item) => (
                        <li key={item} className="leading-snug">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-glow">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-10 flex flex-col justify-center gap-3 sm:flex-row" delay={180}>
            <a
              href={whatsappLink("Hello Felix Creative Hub! I'd like a quote for a service in Nairobi.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
            >
              <MessageCircle className="h-5 w-5" />
              Request a Quote on WhatsApp
            </a>
            <a
              href={telLink()}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
            >
              <Phone className="h-4 w-4" />
              Call {SITE.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </section>

      {/* ============ FEATURED WORK ============ */}
      <section className="section-pad relative bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
              Our Portfolio
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              Work That <span className="text-gradient">Speaks</span> for Itself
            </h2>
            <p className="mt-4 text-muted-foreground">
              A selection of recent projects across design, branding and video.
            </p>
          </Reveal>

          <Reveal className="mt-14" delay={150}>
            <PortfolioGrid items={items} showFilters={false} limit={6} />
          </Reveal>

          <Reveal className="mt-10 text-center" delay={250}>
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-8 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ ABOUT TEASER ============ */}
      <section className="section-pad relative overflow-hidden">
        <div className="animate-float absolute right-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/40 to-transparent blur-2xl" />
                <img
                  src={aboutStudio}
                  alt="Inside the Felix Creative Hub studio"
                  className="relative w-full rounded-3xl border border-border object-cover shadow-2xl"
                  width={1024}
                  height={1024}
                  loading="lazy"
                />
              </div>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
                About Us
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
                A Studio Focused on <span className="text-gradient">Your Growth</span>
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Felix Creative Hub serves businesses in Nairobi, Kenya with
                thoughtful print design, branding, video editing, website
                development and digital marketing. We combine strategy with
                craft so each project works as hard as your business does.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappLink("Hello Felix Creative Hub! I'd like to discuss a project in Nairobi.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
                <a
                  href={telLink()}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ CTA BAND ============ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/25 via-primary/10 to-primary-glow/25" />
        <div className="hero-grid absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Need a Quote in Nairobi? <span className="text-gradient">Let's Create.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Contact Felix Creative Hub for print, design, branding and digital services across Nairobi, Kenya.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href={whatsappLink("Hello Felix Creative Hub! I'd like a quote for a project in Nairobi.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-[0_18px_50px_-14px_color-mix(in_oklab,var(--color-primary)_80%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto sm:px-8"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp for a Quote
              </a>
              <a
                href={telLink()}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3.5 font-semibold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 sm:w-auto sm:px-8"
              >
                <Phone className="h-5 w-5" />
                Call {SITE.phoneDisplay}
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3.5 font-semibold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 sm:w-auto sm:px-8"
              >
                Send a Message
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
