import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  Award,
  Clock,
  Target,
  Check,
  ArrowRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { Reveal } from "@/components/reveal";
import { SITE, whatsappLink, telLink } from "@/lib/site";
import aboutStudio from "@/assets/about-studio.jpg";

export const Route = createFileRoute("/about")({ staticData: { sitemap: true },
  component: AboutPage,
  head: () => ({ links: [{ rel: "canonical", href: "https://felixcreativeshub.co.ke/about/" }],
    meta: [
      {
        title: "About Us — A Creative Studio That Helps Businesses Grow | Felix Creative Hub",
      },
      {
        name: "description",
        content:
          "Felix Creative Hub provides print, design, branding, website and digital marketing services to businesses in Nairobi, Kenya.",
      },
      { property: "og:title", content: "About Felix Creative Hub" },
      {
        property: "og:description",
        content:
          "A Nairobi creative studio for print design, branding, video editing, website development and digital marketing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }, { property: "og:url", content: "https://felixcreativeshub.co.ke/about/" }, { property: "og:image", content: "https://felixcreativeshub.co.ke/favicon.png" }, { name: "twitter:title", content: "About Felix Creative Hub" }, { name: "twitter:description", content: "A Nairobi creative studio for print design, branding, video editing, website development and digital services." }, { name: "twitter:image", content: "https://felixcreativeshub.co.ke/favicon.png" },
    ],
  }),
});

const VALUES = [
  {
    icon: Sparkles,
    title: "Creativity First",
    text: "Every project starts from a blank page — no templates, no shortcuts, only original ideas shaped around your brand.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    text: "We hold every deliverable to an international standard, from pixel-perfect layouts to color-graded video.",
  },
  {
    icon: Clock,
    title: "Reliable Delivery",
    text: "Clear timelines and honest communication — you always know what is happening with your project.",
  },
  {
    icon: Target,
    title: "Results Driven",
    text: "Beautiful is not enough. Our designs are built to attract attention and convert it into customers.",
  },
] as const;

const DELIVERS = [
  "Designs tailored to your business and audience",
  "Brand consistency across every touchpoint",
  "Fast turnarounds without cutting corners",
  "A creative partner who listens first",
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="pt-16 md:pt-20">
        <section className="relative overflow-hidden py-20">
          <div className="hero-grid absolute inset-0" />
          <div className="animate-pulse-glow absolute left-1/3 top-0 h-72 w-72 rounded-full bg-primary/20 blur-[110px]" />
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
                About Us
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold sm:text-6xl">
                Design With <span className="text-gradient">Purpose</span>
              </h1>
              <p className="mt-5 text-muted-foreground sm:text-lg">
                We are {SITE.name}, serving businesses across {SITE.location} with print, creative and digital services.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pb-24">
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
              <Reveal delay={120}>
                <h2 className="font-display text-3xl font-bold sm:text-4xl">
                  Your Creative <span className="text-gradient">Partner</span>
                </h2>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  Felix Creative Hub serves Nairobi businesses with catalogues,
                  flyers, brochures, business stationery, posters, banners,
                  logo design, branding, video editing and online services. We
                  believe great design is more than decoration — it is
                  communication, positioning and trust built into every visual
                  your customers see.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  From a single logo to a complete brand identity or a
                  promotional video campaign, we work side by side with you to
                  translate your vision into visuals that demand attention and
                  earn confidence.
                </p>
                <ul className="mt-8 space-y-3">
                  {DELIVERS.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20">
                        <Check className="h-3 w-3 text-primary-glow" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section-pad bg-card/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
                Why Choose Us
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
                What We <span className="text-gradient">Stand For</span>
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((value, i) => (
                <Reveal key={value.title} delay={i * 100}>
                  <div className="group h-full rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/50">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary-glow transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                      <value.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {value.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/25 via-primary/10 to-primary-glow/25" />
          <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-display text-4xl font-bold sm:text-5xl">
                Let's Grow Your <span className="text-gradient">Brand Together</span>
              </h2>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat With Us
                </a>
                <a
                  href={telLink()}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-8 py-4 font-semibold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <Phone className="h-4 w-4" />
                  Call {SITE.phoneDisplay}
                </a>
                <Link
                  to="/portfolio"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-8 py-4 font-semibold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
                >
                  See Our Work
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
