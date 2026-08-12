import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Plus } from "lucide-react";
import type { Product } from "../../types";
import { useStore } from "../../store/store";
import { cn, discountPercent, formatPrice } from "../../lib/utils";
import { EASE, VIEWPORT_EARLY } from "../../lib/motion";
import { SmartImage } from "../ui/SmartImage";
import { Badge, Rating } from "../ui/Bits";

/* ------------------------------ wishlist mark ----------------------------- */

export function WishlistButton({
  product,
  className,
  tone = "dark",
}: {
  product: Product;
  className?: string;
  tone?: "dark" | "light";
}) {
  const { isWished, toggleWishlist } = useStore();
  const wished = isWished(product.id);

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(product.id)}
      aria-pressed={wished}
      aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      className={cn(
        "group/w relative grid h-10 w-10 place-items-center border backdrop-blur-sm transition-colors duration-300",
        tone === "dark"
          ? "border-paper/20 bg-ink/40 text-paper hover:border-volt"
          : "border-ink/15 bg-paper/60 text-ink hover:border-ink",
        className,
      )}>
      <motion.span
        key={String(wished)}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 460, damping: 18 }}
        className="grid place-items-center">
        <Heart
          className={cn("h-4 w-4 transition-colors", wished && "fill-volt text-volt")}
          strokeWidth={1.25}
        />
      </motion.span>
      {wished && (
        <motion.span
          initial={{ scale: 0.4, opacity: 0.7 }}
          animate={{ scale: 1.9, opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE.out }}
          className="pointer-events-none absolute inset-0 border border-volt"
        />
      )}
    </button>
  );
}

/* -------------------------------- the card -------------------------------- */

interface ProductCardProps {
  product: Product;
  index?: number;
  /** Cards deliberately vary in height so grids never read as a template. */
  ratio?: "portrait" | "tall" | "square";
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Paper sections need the inverted treatment. */
  tone?: "dark" | "light";
}

const RATIO: Record<NonNullable<ProductCardProps["ratio"]>, string> = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
  square: "aspect-square",
};

export function ProductCard({
  product,
  index,
  ratio = "portrait",
  priority,
  sizes = "(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 88vw",
  className,
  tone = "dark",
}: ProductCardProps) {
  const { addToCart } = useStore();
  const imageRef = useRef<HTMLDivElement>(null);
  const discount = discountPercent(product.price, product.originalPrice);
  const secondary = product.images[1];
  const soldOut = product.status === "sold-out";

  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_EARLY}
      transition={{ duration: 0.9, ease: EASE.out, delay: ((index ?? 0) % 3) * 0.07 }}
      data-cursor="view"
      className={cn("group relative flex flex-col", className)}>
      {/* meta rule */}
      <div
        className={cn(
          "flex items-center justify-between border-t pb-3 pt-2.5",
          tone === "dark" ? "border-paper/15" : "border-ink/15",
        )}>
        <span className="label text-[color:var(--nova-muted)]">
          {index !== undefined ? String(index + 1).padStart(3, "0") : product.category}
        </span>
        <div className="flex items-center gap-2">
          {discount && <Badge tone="volt">−{discount}%</Badge>}
          {product.badges?.slice(0, 1).map((badge) => (
            <Badge key={badge}>{badge}</Badge>
          ))}
        </div>
      </div>

      {/* image stage */}
      <div
        ref={imageRef}
        className={cn("stage relative w-full overflow-hidden", RATIO[ratio])}>
        <SmartImage
          src={product.images[0]}
          alt={product.name}
          sizes={sizes}
          priority={priority}
          wrapperClassName="absolute inset-0 h-full w-full"
          className={cn(
            "transition-transform duration-[900ms] ease-nova will-change-transform",
            "group-hover:scale-[1.05]",
            secondary && "group-hover:opacity-0 group-hover:duration-500",
            soldOut && "opacity-45 grayscale",
          )}
        />

        {secondary && (
          <SmartImage
            src={secondary}
            alt=""
            sizes={sizes}
            wrapperClassName="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 ease-nova group-hover:opacity-100"
            className="scale-[1.05] transition-transform duration-[900ms] ease-nova group-hover:scale-100"
          />
        )}

        {/* wishlist */}
        <div
          data-cursor="default"
          className="absolute right-3 top-3 z-20 translate-y-[-6px] opacity-0 transition-all duration-500 ease-nova focus-within:translate-y-0 focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
          <WishlistButton product={product} tone={tone} />
        </div>

        {/* quick add */}
        {!soldOut && (
          <button
            type="button"
            onClick={() => addToCart(product, { origin: imageRef.current, quantity: 1 })}
            data-cursor="default"
            className="group/add absolute inset-x-0 bottom-0 z-20 flex h-12 translate-y-full items-center justify-between bg-paper px-4 text-ink transition-transform duration-500 ease-nova focus-visible:translate-y-0 group-hover:translate-y-0">
            <span className="label">Quick add</span>
            <Plus
              className="h-4 w-4 transition-transform duration-500 ease-nova group-hover/add:rotate-90"
              strokeWidth={1.25}
            />
          </button>
        )}

        {soldOut && (
          <div className="absolute inset-0 z-20 grid place-items-center">
            <span className="label border border-paper/40 px-3 py-2 backdrop-blur-sm">Sold out</span>
          </div>
        )}
      </div>

      {/* copy */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="label text-[color:var(--nova-muted)]">{product.brand}</p>
            <h3 className="mt-2 font-display text-[1.05rem] leading-tight tracking-tighter2">
              <Link
                to={`/product/${product.slug}`}
                className="after:absolute after:inset-0 after:z-10 after:content-['']">
                {product.name}
              </Link>
            </h3>
            <p className="meta mt-1.5 text-[color:var(--nova-muted)]">{product.descriptor}</p>
          </div>

          <div className="shrink-0 text-right">
            <p className="font-display text-[1.05rem] tabular-nums tracking-tighter2">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice && (
              <p className="meta mt-1 text-[color:var(--nova-muted)] line-through">
                {formatPrice(product.originalPrice)}
              </p>
            )}
          </div>
        </div>

        <Rating value={product.rating} reviews={product.reviews} compact className="mt-3" />
      </div>
    </motion.article>
  );
}
