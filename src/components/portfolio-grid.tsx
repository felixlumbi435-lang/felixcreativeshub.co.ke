import { useEffect, useState } from "react";
import { Plus, ArrowUpRight, X, MessageCircle } from "lucide-react";
import { ArtImage } from "@/components/art-image";
import { CATEGORIES, type PortfolioItem } from "@/lib/portfolio";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

function orderMessage(item: PortfolioItem) {
  return `Hello Felix Creative Hub! I saw your ${item.title} (${item.category}) on your website and would like to order a similar design.`;
}

function Lightbox({
  item,
  onClose,
}: {
  item: PortfolioItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-background/90 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close preview"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/80 text-foreground backdrop-blur transition-colors hover:border-primary/60 hover:text-primary"
      >
        <X className="h-5 w-5" />
      </button>

      <figure
        className="relative my-auto flex w-full max-w-3xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex max-h-[68vh] items-center justify-center">
          <ArtImage
            src={item.image_url}
            alt={item.title}
            className="max-h-[68vh] w-auto max-w-full rounded-2xl border border-border object-contain shadow-[0_40px_120px_-40px_color-mix(in_oklab,var(--color-primary)_55%,transparent)]"
          />
        </div>
        <figcaption className="mt-6 w-full rounded-3xl border border-border bg-card/90 p-6 text-center backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">
            {item.category}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
            {item.title}
          </h3>
          {item.description && (
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          )}
          <a
            href={whatsappLink(orderMessage(item))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-[0_18px_50px_-14px_color-mix(in_oklab,var(--color-primary)_80%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
          >
            <MessageCircle className="h-5 w-5" />
            Order a Design Like This on WhatsApp
          </a>
        </figcaption>
      </figure>
    </div>
  );
}

export function PortfolioGrid({
  items,
  showFilters = true,
  limit,
  className,
}: {
  items: PortfolioItem[];
  showFilters?: boolean;
  limit?: number;
  className?: string;
}) {
  const [active, setActive] = useState<string>("All");
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  const filtered =
    active === "All" ? items : items.filter((item) => item.category === active);
  const shown = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className={className}>
      {showFilters && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {["All", ...CATEGORIES].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                active === category
                  ? "bg-primary text-primary-foreground shadow-[0_10px_30px_-12px_color-mix(in_oklab,var(--color-primary)_75%,transparent)]"
                  : "border border-border bg-card/60 text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          No projects in this category yet — check back soon.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => (
            <figure
              key={item.id}
              onClick={() => setSelected(item)}
              className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-3xl border border-border bg-card transition-transform duration-500 hover:-translate-y-1"
            >
              <ArtImage
                src={item.image_url}
                alt={item.title}
                className="h-full w-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">
                  {item.category}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-muted-foreground opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {item.description}
                  </p>
                )}
              </figcaption>
              <div className="absolute right-5 top-5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-primary/90 text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </figure>
          ))}
        </div>
      )}

      {limit && filtered.length > limit && (
        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Plus className="h-4 w-4 text-primary" />
          {filtered.length - limit} more projects in the full portfolio
        </p>
      )}

      {selected && (
        <Lightbox item={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
