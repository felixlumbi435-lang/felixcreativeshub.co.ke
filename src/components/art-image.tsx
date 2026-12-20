import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

/**
 * Renders a portfolio image from either a direct URL (bundled asset pointers
 * like /__l5e/...) or a storage path inside the private "portfolio" bucket,
 * which is downloaded through the storage API so RLS applies.
 */

const objectUrlCache = new Map<string, Promise<string | null>>();

function loadObjectUrl(path: string) {
  let cached = objectUrlCache.get(path);
  if (!cached) {
    cached = supabase.storage.from("portfolio").download(path).then(
      ({ data }) => (data ? URL.createObjectURL(data) : null),
      () => null,
    );
    objectUrlCache.set(path, cached);
  }
  return cached;
}

function isDirectUrl(src: string) {
  return (
    src.startsWith("/__l5e/") ||
    src.startsWith("http") ||
    src.startsWith("data:") ||
    src.startsWith("/")
  );
}

export function ArtImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const direct = isDirectUrl(src);
  const [resolved, setResolved] = useState<string | null>(direct ? src : null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (isDirectUrl(src)) {
      setResolved(src);
      setFailed(false);
      return;
    }
    let alive = true;
    setResolved(null);
    setFailed(false);
    loadObjectUrl(src).then((url) => {
      if (!alive) return;
      if (url) setResolved(url);
      else setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, [src]);

  if (failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-muted text-muted-foreground",
          className,
        )}
      >
        <ImageOff className="h-6 w-6" />
      </div>
    );
  }

  if (!resolved) {
    return <div className={cn("animate-pulse bg-muted", className)} />;
  }

  return (
    <img
      src={resolved}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn("object-cover", className)}
    />
  );
}
