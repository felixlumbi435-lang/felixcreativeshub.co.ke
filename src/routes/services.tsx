import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Palette,
  Layers,
  Clapperboard,
  Check,
  ArrowRight,
  MessageCircle,
  Phone,
  Compass,
  PenTool,
  Rocket,
  HeartHandshake,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { Reveal } from "@/components/reveal";
import { SERVICES, SITE, whatsappLink, telLink } from "@/lib/site";

export const Route = createFileRoute("/services")({ staticData: { sitemap: true },
  component: ServicesPage,
  head: () => ({ links: [{ rel: "canonical", href: "https://felixcreativeshub.co.ke/services/" }],
    meta: [
      {
        title: "Design, Printing & Digital Services in Nairobi | Felix Creative Hub",
      },
      {
        name: "description",
        content:
          "Catalogues, flyers and brochures, letterheads and business cards, posters, receipt books, banner printing, logo design, branding, video editing, website development, digital marketing and online services in Nairobi, Kenya.",
      },
      { property: "og:title", content: "Nairobi Design, Print & Digital Services — Felix Creative Hub" },
      {
        property: "og:description",
        content:
          "Creative print, branding and online services for Nairobi businesses. Call or WhatsApp 0741 447740 for a quote.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }, { property: "og:url", content: "https://felixcreativeshub.co.ke/services/" }, { property: "og:image", content: "https://felixcreativeshub.co.ke/favicon.png" }, { name: "twitter:title", content: "Nairobi Design, Print & Digital Services — Felix Creative Hub" }, { name: "twitter:description", content: "Catalogues, flyers, brochures, business cards, posters, receipt books, banners, branding, printing and digital services in Nairobi." }, { name: "twitter:image", content: "https://felixcreativeshub.co.ke/favicon.png" },
    ],
  }),
});

const SERVICE_ICONS = [Palette, Layers, Clapperboard];

const PROCESS = [
  {
    icon: Compass,
    title: "Discover",
    text: "We listen to your goals, audience and style to understand what your brand truly needs.",
  },
  {
    icon: PenTool,
    title: "Design",
    text: "We craft concepts with premium detail and share them with you for feedback.",
  },
  {
    icon: Rocket,
    title: "Deliver",
    text: "You receive polished, ready-to-use files optimized for print and digital.",
  },
  {
    icon: HeartHandshake,
    title: "Support",
    text: "We stay available for revisions and future design needs as your business grows.",
  },
] as const;

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="pt-16 md:pt-20">
        {/* Page header */}
        <section className="relative overflow-hidden py-20">
          <div className="hero-grid absolute inset-0" />
          <div className="animate-pulse-glow absolute left-1/4 top-0 h-72 w-72 rounded-full bg-primary/20 blur-[110px]" />
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
                Our Services
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold sm:text-6xl">
                Creative Services for{" "}
                <span className="text-gradient">Nairobi Businesses</span>
              </h1>
              <p className="mt-5 text-muted-foreground sm:text-lg">
                From print-ready business materials to websites and digital marketing, find the right service for your business in Nairobi, Kenya.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={whatsappLink("Hello Felix Creative Hub! I'd like a quote for a service in Nairobi.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  <MessageCircle className="h-5 w-5" />
                  Get a WhatsApp Quote
                </a>
                <a
                  href={telLink()}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Service detail blocks */}
        <section className="section-pad pt-4">
          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
            {SERVICES.map((service, i) => {
              const Icon = SERVICE_ICONS[i] ?? Palette;
              return (
                <Reveal key={service.id} delay={i * 80}>
                  <article
                    className={
                      "grid items-center gap-10 rounded-[2rem] border border-border bg-card p-8 sm:p-12 lg:grid-cols-2" +
                      (i % 2 === 1 ? " lg:[&>*:first-child]:order-2" : "")
                    }
                  >
                    <div>
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary-glow">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl">
                        {service.title}
                      </h2>
                      <p className="mt-4 leading-relaxed text-muted-foreground">
                        {service.blurb}
                      </p>
                      <Link
                        to="/portfolio"
                        className="group mt-6 inline-flex items-center gap-2 font-semibold text-primary-glow transition-colors hover:text-primary"
                      >
                        See examples
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-4 py-3 text-sm transition-colors duration-300 hover:border-primary/50"
                        >
                          <Check className="h-4 w-4 shrink-0 text-primary-glow" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Process */}
        <section className="section-pad bg-card/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
                How We Work
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
                Simple, Fast, <span className="text-gradient">Professional</span>
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((step, i) => (
                <Reveal key={step.title} delay={i * 100}>
                  <div className="group h-full rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/50">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary-glow transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                        <step.icon className="h-6 w-6" />
                      </div>
                      <span className="font-display text-4xl font-bold text-border">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/25 via-primary/10 to-primary-glow/25" />
          <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-display text-4xl font-bold sm:text-5xl">
                Ready to Start? <span className="text-gradient">Let's Talk.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Tell us what your Nairobi business needs and request a quote directly.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                href={whatsappLink("Hello Felix Creative Hub! I'd like a quote for a project in Nairobi.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-[0_18px_50px_-14px_color-mix(in_oklab,var(--color-primary)_80%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 sm:px-8"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp for a Quote
              </a>
                <a
                  href={telLink()}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 sm:px-8"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
