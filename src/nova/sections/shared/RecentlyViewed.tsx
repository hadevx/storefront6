import { Link } from "react-router-dom";
import type { Product } from "../../types";
import { getProductById } from "../../data/products";
import { useStore } from "../../store/store";
import { formatPrice } from "../../lib/utils";
import { SmartImage } from "../../components/ui/SmartImage";
import { SectionLabel } from "../../components/ui/Bits";

/** Only ever renders once there is genuinely something to show. */
export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const { recent } = useStore();
  const items = recent
    .filter((id) => id !== excludeId)
    .map(getProductById)
    .filter((p): p is Product => Boolean(p))
    .slice(0, 6);

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="recent-heading"
      className="edge mx-auto max-w-edge border-t border-[color:var(--nova-line)] py-16">
      <div className="flex items-end justify-between gap-6">
        <SectionLabel>Recently viewed</SectionLabel>
        <span id="recent-heading" className="meta text-[color:var(--nova-muted)]">
          {String(items.length).padStart(2, "0")} items
        </span>
      </div>

      <ul className="no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-2">
        {items.map((product) => (
          <li key={product.id} className="w-40 shrink-0 sm:w-48">
            <Link to={`/product/${product.slug}`} data-cursor="view" className="group block">
              <SmartImage
                src={product.images[0]}
                alt={product.name}
                sizes="200px"
                width={480}
                wrapperClassName="aspect-square w-full bg-ink-soft"
                className="transition-transform duration-700 ease-nova group-hover:scale-105"
              />
              <p className="label mt-3 text-[color:var(--nova-muted)]">{product.brand}</p>
              <p className="mt-1.5 truncate font-display text-sm tracking-tighter2">
                {product.name}
              </p>
              <p className="meta mt-1 text-[color:var(--nova-muted)]">
                {formatPrice(product.price)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
