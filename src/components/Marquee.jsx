import { useEffect, useMemo, useRef, useState } from "react";

/**
 * BrandsLogoMarquee (React)
 * - Uses online SVG logos via Simple Icons CDN (jsDelivr)
 * - Seamless infinite loop (requestAnimationFrame)
 * - Auto width measurement (ResizeObserver)
 * - Pause on hover / touch
 * - Gradient edge fade
 *
 * Source:
 * Simple Icons CDN usage: https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/[slug].svg :contentReference[oaicite:1]{index=1}
 */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const onChange = () => setReduced(!!mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

function LogoChip({ name, src }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={[
        "shrink-0",
        "rounded-2xl",
        "border border-white/10",
        "bg-white/[0.04]",
        "px-5 py-4",
        "shadow-[0_18px_60px_rgba(0,0,0,0.55)]",
        "backdrop-blur-md",
        "flex items-center justify-center gap-3",
      ].join(" ")}
      title={name}
      aria-label={name}>
      {!failed ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
          className={[
            "h-7 sm:h-8 w-auto",
            "opacity-85",
            // force cream/white look to match your hero
            "[filter:brightness(0)_invert(1)]",
          ].join(" ")}
        />
      ) : (
        <span className="text-[12px] tracking-[0.35em] uppercase text-[#f7f2ea]/80">{name}</span>
      )}
    </div>
  );
}

export default function BrandsLogoMarquee({
  speed = 55, // px/sec
  pauseOnHover = true,
  className = "",
  title = "Brands",
  subtitle = "ماركات الملابس",
}) {
  const reducedMotion = usePrefersReducedMotion();

  // ✅ Logos from Simple Icons CDN (jsDelivr)
  // Tip: If a logo ever 404s, adjust the "slug" to match Simple Icons slug.
  const brands = useMemo(() => {
    const base = "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/";
    return [
      { name: "Zara", slug: "zara" },
      { name: "H&M", slug: "hm" },
      //   { name: "Mango", slug: "mango" },
      { name: "Nike", slug: "nike" },
      { name: "Adidas", slug: "adidas" },
      { name: "Puma", slug: "puma" },
      //   { name: "Levi's", slug: "levis" },
      //   { name: "Tommy Hilfiger", slug: "tommyhilfiger" },
      //   { name: "Calvin Klein", slug: "calvinklein" },
      //   { name: "Lacoste", slug: "lacoste" },
      { name: "Guess", slug: "guess" },
      { name: "Under Armour", slug: "underarmour" },
      { name: "New Balance", slug: "newbalance" },
      { name: "Reebok", slug: "reebok" },
      //   { name: "Hugo Boss", slug: "hugoboss" },
      //   { name: "Diesel", slug: "diesel" },
    ].map((b) => ({ ...b, src: `${base}${b.slug}.svg` }));
  }, []);

  const trackRef = useRef(null);
  const setARef = useRef(null);

  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const xRef = useRef(0);
  const widthRef = useRef(0);

  const [paused, setPaused] = useState(false);

  // Measure width of set A
  useEffect(() => {
    const measure = () => {
      widthRef.current = setARef.current?.scrollWidth || 0;
    };
    measure();

    const ro = new ResizeObserver(measure);
    if (setARef.current) ro.observe(setARef.current);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [brands]);

  // Animation loop
  useEffect(() => {
    if (reducedMotion) return;

    const tick = (t) => {
      if (!lastRef.current) lastRef.current = t;
      const dt = (t - lastRef.current) / 1000;
      lastRef.current = t;

      const w = widthRef.current;
      if (!paused && w > 0 && trackRef.current) {
        xRef.current -= speed * dt;
        if (-xRef.current >= w) xRef.current += w; // wrap seamlessly
        trackRef.current.style.transform = `translate3d(${xRef.current}px,0,0)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [paused, speed, reducedMotion]);

  return (
    <section className={["relative overflow-hidden bg-[#0c0607] py-14", className].join(" ")}>
      {/* hero-like overlays */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06)_0%,transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(60,10,18,0.55)_0%,rgba(10,5,8,0.92)_70%,rgba(0,0,0,1)_100%)]" />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_280px_rgba(0,0,0,0.85)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay bg-[linear-gradient(0deg,transparent,rgba(255,255,255,0.35),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-white/60">{title}</p>
          <h2 className="mt-3 test text-4xl md:text-5xl tracking-wide text-[#f7f2ea]">
            {subtitle}
          </h2>
        </div>

        {/* Marquee container */}
        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 shadow-[0_40px_120px_rgba(0,0,0,0.65)]"
          onMouseEnter={() => pauseOnHover && setPaused(true)}
          onMouseLeave={() => pauseOnHover && setPaused(false)}
          onTouchStart={() => pauseOnHover && setPaused(true)}
          onTouchEnd={() => pauseOnHover && setPaused(false)}>
          {/* edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/55 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/55 to-transparent z-10" />

          {/* track */}
          <div
            ref={trackRef}
            className="flex w-max items-center gap-4 sm:gap-5 will-change-transform"
            style={{ transform: "translate3d(0,0,0)" }}>
            {/* Set A (measured) */}
            <div ref={setARef} className="flex items-center gap-4 sm:gap-5 shrink-0">
              {brands.map((b) => (
                <LogoChip key={`a-${b.slug}`} name={b.name} src={b.src} />
              ))}
            </div>

            {/* Set B (clone) */}
            <div className="flex items-center gap-4 sm:gap-5 shrink-0">
              {brands.map((b) => (
                <LogoChip key={`b-${b.slug}`} name={b.name} src={b.src} />
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3 text-[10px] tracking-[0.28em] uppercase text-white/45">
            <span className="h-[1px] w-10 bg-white/15" />
            <span>{paused ? "Paused" : "Scrolling"}</span>
            <span className="h-[1px] w-10 bg-white/15" />
          </div>
        </div>
      </div>
    </section>
  );
}
