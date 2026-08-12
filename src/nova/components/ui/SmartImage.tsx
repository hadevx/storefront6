import { useState } from "react";
import { imagePlaceholder, imageSrcSet, imageUrl } from "../../data/images";
import { cn } from "../../lib/utils";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Wrapper classes — put aspect ratio and rounding here. */
  wrapperClassName?: string;
  sizes?: string;
  /** Skips lazy-loading for above-the-fold art. */
  priority?: boolean;
  /** Rendered width hint used for the non-srcSet fallback. */
  width?: number;
  quality?: number;
}

/**
 * Every image on the site goes through here: width-appropriate srcSet, a blurred
 * stand-in while it streams, lazy loading below the fold, and a designed state
 * for when a file simply doesn't arrive.
 */
export function SmartImage({
  src,
  alt,
  className,
  wrapperClassName,
  sizes = "100vw",
  priority = false,
  width = 1440,
  quality = 72,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const placeholder = imagePlaceholder(src);

  return (
    <div className={cn("relative overflow-hidden bg-ink-soft", wrapperClassName)}>
      {placeholder && !loaded && !failed && (
        <img
          src={placeholder}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl"
        />
      )}

      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink-soft text-smoke-500">
          <span className="hairline-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <span className="label relative">Image unavailable</span>
        </div>
      ) : (
        <img
          src={imageUrl(src, width, quality)}
          srcSet={imageSrcSet(src, quality)}
          sizes={sizes}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          // @ts-expect-error fetchpriority is valid HTML, not yet in React's types
          fetchpriority={priority ? "high" : undefined}
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full object-cover transition-opacity duration-700 ease-nova",
            loaded ? "opacity-100" : "opacity-0",
            className,
          )}
        />
      )}
    </div>
  );
}
