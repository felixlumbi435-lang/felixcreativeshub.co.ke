import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MessageCircle, ArrowRight, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { Reveal } from "@/components/reveal";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { portfolioQueryOptions } from "@/lib/portfolio";
import { SITE, whatsappLink, telLink } from "@/lib/site";

export const Route = createFileRoute("/portfolio")({ staticData: { sitemap: true },
  component: PortfolioPage,
  head: () => ({ links: [{ rel: "canonical", href: "https://felixcreativeshub.co.ke/portfolio/" }],
    meta: [
      {
        title: "Portfolio | Felix Creative Hub Design & Print Work in Nairobi",
      },
      {
        name: "description",
        content:
          "Browse Felix Creative Hub's design and print work for Nairobi, Kenya, including logos, posters, flyers, brochures, branding and banners.",
      },
      { property: "og:title", content: "Nairobi Design & Print Portfolio — Felix Creative Hub" },
      {
        property: "og:description",
        content:
          "Explore print, design, branding and video projects from Felix Creative Hub in Nairobi, Kenya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }, { property: "og:url", content: "https://felixcreativeshub.co.ke/portfolio/" }, { property: "og:image", content: "https://felixcreativeshub.co.ke/favicon.png" }, { name: "twitter:title", content: "Nairobi Design & Print Portfolio — Felix Creative Hub" }, { name: "twitter:description", content: "Explore print, design, branding and video projects from Felix Creative Hub in Nairobi, Kenya." }, { name: "twitter:image", content: "https://felixcreativeshub.co.ke/favicon.png" },
    ],
  }),
});

function PortfolioPage() {
  const { data: items } = useSuspenseQuery(portfolioQueryOptions);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="pt-16 md:pt-20">
        <section className="relative overflow-hidden py-20">
          <div className="hero-grid absolute inset-0" />
          <div className="animate-pulse-glow absolute right-1/4 top-0 h-72 w-72 rounded-full bg-primary/20 blur-[110px]" />
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
                Our Work
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold sm:text-6xl">
                A Gallery of <span className="text-gradient">Bold Ideas</span>
              </h1>
              <p className="mt-5 text-muted-foreground sm:text-lg">
                Explore print, design, branding and video work for businesses in Nairobi, Kenya.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <PortfolioGrid items={items} />
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-border">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/25 via-primary/10 to-primary-glow/25" />
          <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-display text-4xl font-bold sm:text-5xl">
                Want Yours Here? <span className="text-gradient">Let's Create It.</span>
              </h2>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a
                  href={whatsappLink("Hello Felix Creative Hub! I'd like a quote for a design or print project in Nairobi.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  <MessageCircle className="h-5 w-5" />
                  Start on WhatsApp
                </a>
                <a
                  href={telLink()}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE.phoneDisplay}
                </a>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-8 py-4 font-semibold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
                >
                  Send a Message
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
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
