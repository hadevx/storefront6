import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/**
 * ProductCard — Hero/Marquee consistent (dark glass + cinematic overlays)
 * - same data logic (images, discount, colors, stock)
 * - better layout + hover (lift, glow, image zoom, vignette)
 * - badges match your glass pill style (tracking wide, border, blur)
 * - no horizontal scroll risk (no negative offsets)
 */

export default function ProductCard({ product, index = 0, lowStockThreshold = 5 }) {
  const [isHovered, setIsHovered] = useState(false);

  const id = product?._id;
  const name = product?.name || "Product";

  const oldPrice = Number(product?.price ?? 0);
  const price = product?.hasDiscount ? Number(product?.discountedPrice ?? oldPrice) : oldPrice;

  const primaryImage =
    product?.image?.[0]?.url || product?.image?.url || product?.image || "/placeholder.svg";

  const hoverImage =
    product?.hoverImage?.url ||
    product?.hoverImage ||
    product?.image?.[1]?.url ||
    product?.image?.[0]?.url ||
    "/placeholder.svg";

  // ✅ colors
  const colors = useMemo(() => {
    const variants = Array.isArray(product?.variants) ? product.variants : [];
    const set = new Set();
    for (const v of variants) if (v?.color) set.add(String(v.color).trim());
    return Array.from(set).filter(Boolean);
  }, [product]);

  const colorToCss = (c) => {
    const key = String(c || "")
      .trim()
      .toLowerCase();

    const map = {
      black: "#111111",
      white: "#ffffff",
      gray: "#9ca3af",
      grey: "#9ca3af",
      silver: "#d1d5db",
      charcoal: "#374151",

      red: "#ef4444",
      maroon: "#7f1d1d",
      burgundy: "#7f1d1d",
      wine: "#7f1d1d",

      blue: "#3b82f6",
      navy: "#1e3a8a",
      sky: "#38bdf8",

      green: "#22c55e",
      olive: "#4d7c0f",
      emerald: "#10b981",

      yellow: "#eab308",
      gold: "#d4af37",
      orange: "#f97316",

      purple: "#a855f7",
      violet: "#8b5cf6",
      pink: "#ec4899",

      brown: "#92400e",
      tan: "#d2b48c",
      beige: "#f5f5dc",
      cream: "#fffdd0",

      "off white": "#f8fafc",
      "off-white": "#f8fafc",
      ivory: "#fffff0",
    };

    return map[key] || "#e5e7eb";
  };

  // ✅ stock
  const stockInfo = useMemo(() => {
    const p = product || {};
    const variants = Array.isArray(p.variants) ? p.variants : [];

    const toNum = (v) => {
      const n = Number(v);
      return Number.isFinite(n) ? n : null;
    };

    let variantSum = 0;
    let hasVariantStockField = false;

    for (const v of variants) {
      const s =
        toNum(v?.stock) ?? toNum(v?.quantity) ?? toNum(v?.inventory) ?? toNum(v?.countInStock);
      if (s !== null) {
        hasVariantStockField = true;
        variantSum += Math.max(0, s);
      }
    }

    const productLevel =
      toNum(p?.stock) ?? toNum(p?.quantity) ?? toNum(p?.inventory) ?? toNum(p?.countInStock);
    const totalStock = hasVariantStockField ? variantSum : (productLevel ?? null);

    const hintedOut = p?.isOutOfStock === true || p?.outOfStock === true || p?.inStock === false;

    const isOutOfStock = totalStock !== null ? totalStock <= 0 : hintedOut;
    const isLowStock =
      !isOutOfStock &&
      totalStock !== null &&
      totalStock > 0 &&
      totalStock <= Number(lowStockThreshold || 0);

    return { totalStock, isOutOfStock, isLowStock };
  }, [product, lowStockThreshold]);

  const badge = useMemo(() => {
    if (stockInfo.isOutOfStock) {
      return { text: "Out of stock", tone: "dark" };
    }
    if (stockInfo.isLowStock) {
      return { text: "Low stock", tone: "light" };
    }
    return null;
  }, [stockInfo]);

  const discountPct = useMemo(() => {
    if (!product?.hasDiscount) return null;
    if (!oldPrice || !price) return null;
    if (price >= oldPrice) return null;
    const pct = Math.round(((oldPrice - price) / oldPrice) * 100);
    return Number.isFinite(pct) ? pct : null;
  }, [product?.hasDiscount, oldPrice, price]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: "easeOut" }}
      className="min-w-0">
      <Link
        to={`/product/${id}`}
        className="group block min-w-0"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-disabled={stockInfo.isOutOfStock ? true : undefined}>
        {/* Card shell */}
        <div
          className={[
            "rounded-3xl overflow-hidden",
            "border border-white/10",
            "bg-white/[0.03]",
            "shadow-[0_26px_90px_rgba(0,0,0,0.55)]",
            "transition-transform duration-500",
            "group-hover:-translate-y-1",
          ].join(" ")}>
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden">
            {/* cinematic overlays (like hero/marquee) */}
            <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.55)_100%)]" />
            <div className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_110px_rgba(0,0,0,0.60)]" />
            <div className="pointer-events-none absolute inset-0 z-10 opacity-[0.06] mix-blend-overlay bg-[linear-gradient(0deg,transparent,rgba(255,255,255,0.35),transparent)]" />

            {/* top glow on hover */}
            <div className="pointer-events-none absolute -inset-24 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08)_0%,transparent_55%)]" />

            {/* badges */}
            <div className="absolute left-3 top-3 z-20 flex flex-col gap-2">
              {badge && (
                <span
                  className={[
                    "inline-flex items-center rounded-full px-3 py-1",
                    "text-[10px] tracking-[0.28em] uppercase",
                    "border backdrop-blur",
                    badge.tone === "dark"
                      ? "bg-black/60 text-[#f7f2ea] border-white/10"
                      : "bg-white/10 text-[#f7f2ea] border-white/20",
                  ].join(" ")}>
                  {badge.text}
                </span>
              )}

              {discountPct ? (
                <span className="inline-flex items-center rounded-full px-3 py-1 text-[10px] tracking-[0.28em] uppercase border border-white/20 bg-white/10 text-[#f7f2ea] backdrop-blur">
                  -{discountPct}%
                </span>
              ) : null}
            </div>

            {/* images */}
            <img
              src={primaryImage}
              alt={name}
              loading="lazy"
              className={[
                "absolute inset-0 h-full w-full object-cover",
                "transition-opacity duration-700 ease-in-out",
                isHovered ? "opacity-0" : "opacity-100",
                "transform-gpu transition-transform duration-700",
                "group-hover:scale-[1.04]",
              ].join(" ")}
            />

            <img
              src={hoverImage}
              alt={`${name} alternate view`}
              loading="lazy"
              className={[
                "absolute inset-0 h-full w-full object-cover",
                "transition-opacity duration-700 ease-in-out",
                isHovered ? "opacity-100" : "opacity-0",
                "transform-gpu transition-transform duration-700",
                "group-hover:scale-[1.04]",
              ].join(" ")}
            />

            {/* out of stock dim */}
            {stockInfo.isOutOfStock && <div className="absolute inset-0 z-20 bg-black/35" />}

            {/* subtle inner rim */}
            <div className="pointer-events-none absolute inset-0 z-20 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
          </div>

          {/* Text */}
          <div className="p-4 sm:p-5">
            <h3 className="font-serif text-[16px] sm:text-[17px] leading-snug text-[#f7f2ea] truncate">
              {name}
            </h3>

            <div className="mt-1 text-sm tracking-wide text-white/70">
              {product?.hasDiscount ? (
                <>
                  <span className="line-through mr-2 text-white/45">{oldPrice.toFixed(3)} KD</span>
                  <span className="text-[#f7f2ea] font-semibold">{price.toFixed(3)} KD</span>
                </>
              ) : (
                <span className="text-[#f7f2ea]">{price.toFixed(3)} KD</span>
              )}
            </div>

            {/* divider */}
            <div className="mt-4 h-px w-full bg-white/10" />

            {/* colors */}
            {colors.length > 0 && (
              <div className="mt-4 flex items-center gap-2">
                {colors.slice(0, 8).map((c) => {
                  const css = colorToCss(c);
                  const isWhiteLike = [
                    "#ffffff",
                    "#f8fafc",
                    "#fffff0",
                    "#fffdd0",
                    "#f5f5dc",
                  ].includes(css);

                  return (
                    <span
                      key={c}
                      title={c}
                      aria-label={c}
                      className="h-3 w-3 rounded-full border"
                      style={{
                        backgroundColor: css,
                        borderColor: isWhiteLike
                          ? "rgba(247,242,234,0.55)"
                          : "rgba(255,255,255,0.18)",
                      }}
                    />
                  );
                })}

                {colors.length > 8 && (
                  <span className="text-xs text-white/60 tracking-wide">+{colors.length - 8}</span>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
