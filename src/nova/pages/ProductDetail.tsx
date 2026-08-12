import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Package, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { getProduct, relatedTo } from "../data/products";
import { CATEGORY_MAP } from "../data/categories";
import { useStore } from "../store/store";
import { useAsyncAction } from "../hooks";
import { cn, discountPercent, formatPrice } from "../lib/utils";
import { EASE } from "../lib/motion";
import { Gallery } from "../components/product/Gallery";
import { Specs } from "../components/product/Specs";
import { Story } from "../components/product/Story";
import { ProductCard, WishlistButton } from "../components/product/ProductCard";
import { Button } from "../components/ui/Button";
import { Badge, QuantityStepper, Rating, SectionLabel, StockDot } from "../components/ui/Bits";
import { TextReveal } from "../components/ui/Reveal";
import { StateBlock } from "../components/ui/States";
import { RecentlyViewed } from "../sections/shared/RecentlyViewed";

const ASSURANCES = [
  { icon: Truck, title: "Dispatched in 24h", body: "Tracked, insured, carbon-offset delivery." },
  { icon: RotateCcw, title: "30-day returns", body: "Unopened or not — if it isn't right, send it back." },
  { icon: ShieldCheck, title: "Two-year warranty", body: "Handled by NOVA, not passed to the brand." },
  { icon: Package, title: "Authorised stock", body: "Sourced direct. Never grey market, never refurbished." },
];

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = useMemo(() => (slug ? getProduct(slug) : undefined), [slug]);
  const { addToCart, markViewed, setCartOpen } = useStore();

  const [colorName, setColorName] = useState("");
  const [variantLabel, setVariantLabel] = useState("");
  const [quantity, setQuantity] = useState(1);
  const galleryRef = useRef<HTMLDivElement>(null);

  // Reset selections whenever the route lands on a different product.
  useEffect(() => {
    if (!product) return;
    setColorName(product.colors[0]?.name ?? "");
    setVariantLabel(product.variants[0]?.label ?? "");
    setQuantity(1);
    markViewed(product.id);
  }, [product, markViewed]);

  const variant = product?.variants.find((v) => v.label === variantLabel);
  const unitPrice = (product?.price ?? 0) + (variant?.priceDelta ?? 0);
  const discount = product ? discountPercent(product.price, product.originalPrice) : null;
  const soldOut = product?.status === "sold-out";

  const { status, run } = useAsyncAction(() => {
    if (!product) return;
    addToCart(product, {
      color: colorName,
      variant: variantLabel,
      quantity,
      origin: galleryRef.current,
    });
  }, 650);

  if (!product) {
    return (
      <div className="edge mx-auto max-w-edge pt-32">
        <StateBlock
          index="Product / 404"
          title="This product is no longer listed."
          body="It may have been superseded, or the link may be out of date. The rest of the index is intact."
          action={
            <Link to="/shop" className="label border-b border-current pb-1 hover:text-volt">
              Back to shop
            </Link>
          }
        />
      </div>
    );
  }

  const related = relatedTo(product, 3);

  return (
    <>
      {/* breadcrumb */}
      <nav aria-label="Breadcrumb" className="edge mx-auto max-w-edge pt-28 sm:pt-32">
        <ol className="meta flex flex-wrap items-center gap-2 text-[color:var(--nova-muted)]">
          <li>
            <Link to="/" className="transition-colors hover:text-paper">
              Index
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to={`/shop/${product.category}`} className="transition-colors hover:text-paper">
              {CATEGORY_MAP[product.category]?.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-paper">{product.name}</li>
        </ol>
      </nav>

      {/* hero */}
      <section className="edge mx-auto grid max-w-edge gap-12 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div ref={galleryRef}>
          <Gallery images={product.images} alt={`${product.brand} ${product.name}`} />
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-3">
            <span className="label text-volt">{CATEGORY_MAP[product.category]?.index}</span>
            <span className="label text-[color:var(--nova-muted)]">{product.brand}</span>
            {discount && <Badge tone="volt">−{discount}%</Badge>}
            {product.badges?.map((badge) => <Badge key={badge}>{badge}</Badge>)}
          </div>

          <h1 className="display mt-6 text-[clamp(2.2rem,5vw,3.6rem)]">
            <TextReveal immediate lines={[product.name]} />
          </h1>

          <p className="serif-accent mt-5 max-w-[30ch] text-[clamp(1.15rem,2vw,1.5rem)] leading-snug text-paper/85">
            {product.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Rating value={product.rating} reviews={product.reviews} />
            <StockDot status={product.status} />
          </div>

          <div className="mt-8 flex items-baseline gap-4 border-t border-[color:var(--nova-line)] pt-8">
            <motion.span
              key={unitPrice}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE.out }}
              className="display text-[clamp(2rem,4vw,3rem)] tabular-nums">
              {formatPrice(unitPrice)}
            </motion.span>
            {product.originalPrice && (
              <span className="meta text-[color:var(--nova-muted)] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="mt-6 max-w-[48ch] leading-relaxed text-[color:var(--nova-muted)] text-pretty">
            {product.description}
          </p>

          {/* colour */}
          {product.colors.length > 0 && (
            <fieldset className="mt-10">
              <legend className="label text-[color:var(--nova-muted)]">
                Finish — <span className="text-paper">{colorName}</span>
              </legend>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setColorName(color.name)}
                    aria-pressed={colorName === color.name}
                    aria-label={color.name}
                    className={cn(
                      "relative grid h-11 w-11 place-items-center border transition-colors duration-300",
                      colorName === color.name
                        ? "border-volt"
                        : "border-[color:var(--nova-line-strong)] hover:border-paper/60",
                    )}>
                    <span
                      className="h-6 w-6 rounded-full"
                      style={{
                        background: color.hexAlt
                          ? `linear-gradient(135deg, ${color.hex} 50%, ${color.hexAlt} 50%)`
                          : color.hex,
                      }}
                    />
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {/* configuration */}
          {product.variants.length > 1 && (
            <fieldset className="mt-8">
              <legend className="label text-[color:var(--nova-muted)]">Configuration</legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.variants.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => setVariantLabel(option.label)}
                    aria-pressed={variantLabel === option.label}
                    className={cn(
                      "label border px-4 py-3 transition-colors duration-300",
                      variantLabel === option.label
                        ? "border-volt bg-volt text-ink"
                        : "border-[color:var(--nova-line-strong)] text-[color:var(--nova-muted)] hover:text-paper",
                    )}>
                    {option.label}
                    {option.priceDelta > 0 && (
                      <span className="ml-2 opacity-60">+{formatPrice(option.priceDelta)}</span>
                    )}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {/* purchase */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <WishlistButton product={product} className="h-12 w-12" />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Button
              full
              size="lg"
              onClick={run}
              disabled={soldOut}
              loading={status === "loading"}
              done={status === "done"}>
              {soldOut ? "Sold out" : status === "done" ? "Added to bag" : "Add to bag"}
            </Button>
            <Button
              full
              size="lg"
              variant="outline"
              disabled={soldOut}
              onClick={() => {
                addToCart(product, { color: colorName, variant: variantLabel, quantity });
                setCartOpen(true);
              }}>
              Buy now
            </Button>
          </div>

          {soldOut && (
            <p className="meta mt-4 text-[color:var(--nova-muted)]">
              Out of stock. Save it to your wishlist and we'll hold one when it returns.
            </p>
          )}

          {/* assurances */}
          <ul className="mt-12 grid gap-x-8 gap-y-6 border-t border-[color:var(--nova-line)] pt-8 sm:grid-cols-2">
            {ASSURANCES.map((item) => (
              <li key={item.title} className="flex gap-3">
                <item.icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-volt"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <span>
                  <span className="label block">{item.title}</span>
                  <span className="meta mt-1.5 block text-[color:var(--nova-muted)]">
                    {item.body}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Specs groups={product.specs} />
      <Story blocks={product.story} />

      {/* related */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="edge mx-auto max-w-edge border-t border-[color:var(--nova-line)] py-20 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel index="Also">Related</SectionLabel>
              <h2 id="related-heading" className="display display-sm mt-6">
                Considered alongside
              </h2>
            </div>
            <Link
              to={`/shop/${product.category}`}
              className="label border-b border-current pb-1 text-[color:var(--nova-muted)] transition-colors hover:text-volt">
              All {CATEGORY_MAP[product.category]?.name.toLowerCase()}
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, i) => (
              <ProductCard
                key={item.id}
                product={item}
                index={i}
                ratio={i === 1 ? "tall" : "portrait"}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 88vw"
              />
            ))}
          </div>
        </section>
      )}

      <RecentlyViewed excludeId={product.id} />
    </>
  );
}
