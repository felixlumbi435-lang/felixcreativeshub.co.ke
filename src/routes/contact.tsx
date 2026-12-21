import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MessageCircle,
  Mail,
  Instagram,
  Facebook,
  Music2,
  Twitter,
  Clock,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { SITE, SOCIALS, whatsappLink, telLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({ staticData: { sitemap: true },
  component: ContactPage,
  head: () => ({ links: [{ rel: "canonical", href: "https://felixcreativeshub.co.ke/contact/" }],
    meta: [
      {
        title: "Contact — Call, WhatsApp or Send a Message | Felix Creative Hub",
      },
      {
        name: "description",
        content:
          `Get in touch with Felix Creative Hub in Nairobi, Kenya. Call or WhatsApp ${SITE.phoneDisplay} to request a quote for print, branding, video, web or digital services.`,
      },
      { property: "og:title", content: "Contact Felix Creative Hub" },
      {
        property: "og:description",
        content:
          `Serving Nairobi, Kenya. Call or WhatsApp ${SITE.phoneDisplay} to request a quote from Felix Creative Hub.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }, { property: "og:url", content: "https://felixcreativeshub.co.ke/contact/" }, { property: "og:image", content: "https://felixcreativeshub.co.ke/favicon.png" }, { name: "twitter:title", content: "Contact Felix Creative Hub" }, { name: "twitter:description", content: "Serving Nairobi, Kenya. Call or WhatsApp 0741 447 740 or email felixlumbi435@gmail.com to request a quote." }, { name: "twitter:image", content: "https://felixcreativeshub.co.ke/favicon.png" },
    ],
  }),
});

const SOCIAL_ICONS = [Instagram, Facebook, Music2, Twitter];

function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="pt-16 md:pt-20">
        <section className="relative overflow-hidden py-20">
          <div className="hero-grid absolute inset-0" />
          <div className="animate-pulse-glow absolute right-1/3 top-0 h-72 w-72 rounded-full bg-primary/20 blur-[110px]" />
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
                Contact Us
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold sm:text-6xl">
                Let's Talk About Your <span className="text-gradient">Project</span>
              </h1>
              <p className="mt-5 text-muted-foreground sm:text-lg">
                Serving Nairobi, Kenya. Choose whatever is easiest — WhatsApp, a phone call, or the form below.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
            <Reveal>
              <div className="rounded-3xl border border-border bg-card p-8 sm:p-10">
                <h2 className="font-display text-2xl font-semibold">
                  Send a Message
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Fill in the form and we'll get back to you as soon as
                  possible.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="space-y-6">
                <div className="rounded-3xl border border-border bg-card p-8">
                  <h2 className="font-display text-2xl font-semibold">
                    Reach Us Directly
                  </h2>
                  <ul className="mt-6 space-y-4">
                    <li>
                      <a
                        href={telLink()}
                        className="group flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-glow transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <Phone className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                            Call us
                          </span>
                          <span className="font-semibold">{SITE.phoneDisplay}</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-glow transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <MessageCircle className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                            WhatsApp
                          </span>
                          <span className="font-semibold">{SITE.phoneDisplay}</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="group flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-glow transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <Mail className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                            Email
                          </span>
                          <span className="font-semibold">{SITE.email}</span>
                        </span>
                      </a>
                    </li>
                    <li className="flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-glow">
                        <Clock className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                          Response time
                        </span>
                        <span className="font-semibold">We usually reply within minutes</span>
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-3xl border border-border bg-card p-8">
                  <h3 className="font-display text-lg font-semibold">
                    Follow Our Work
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    New designs and videos posted regularly.
                  </p>
                  <div className="mt-5 flex gap-2">
                    {SOCIALS.map((social, i) => {
                      const Icon = SOCIAL_ICONS[i] ?? Instagram;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background/60 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
                        >
                          <Icon className="h-5 w-5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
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
