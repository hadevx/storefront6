import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NEW_ARRIVALS } from "../../data/products";
import { useDragScroll } from "../../hooks";
import { useStore } from "../../store/store";
import { cn, formatPrice, pad } from "../../lib/utils";
import { SmartImage } from "../../components/ui/SmartImage";
import { SectionLabel, StockDot } from "../../components/ui/Bits";
import { TextReveal } from "../../components/ui/Reveal";
import { WishlistButton } from "../../components/product/ProductCard";

/**
 * A horizontal rail that behaves the same however you drive it: trackpad,
 * wheel, drag, arrow keys or touch. Snap points keep it from feeling loose.
 */
export function NewTechnology() {
  const { ref, dragging } = useDragScroll<HTMLDivElement>();
  const [active, setActive] = useState(0);
  const { addToCart } = useStore();

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const children = Array.from(el.children) as HTMLElement[];
    const centre = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let best = Infinity;
    children.forEach((child, i) => {
      const mid = child.offsetLeft + child.offsetWidth / 2;
      const distance = Math.abs(mid - centre);
      if (distance < best) {
        best = distance;
        closest = i;
      }
    });
    setActive(closest);
  }, [ref]);

  const step = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const child = el.children[Math.min(Math.max(active + direction, 0), el.children.length - 1)] as
      | HTMLElement
      | undefined;
    child?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <section
      aria-labelledby="new-heading"
      className="relative overflow-hidden border-t border-[color:var(--nova-line)] bg-ink py-24 sm:py-32">
      <div className="edge mx-auto flex max-w-edge flex-wrap items-end justify-between gap-8">
        <div>
          <SectionLabel index="04">New technology</SectionLabel>
          <h2 id="new-heading" className="display display-lg mt-8">
            <TextReveal lines={["Just landed."]} />
          </h2>
        </div>

        <div className="flex items-center gap-6">
          <span className="meta text-[color:var(--nova-muted)]">
            <span className="text-paper">{pad(active + 1)}</span> / {pad(NEW_ARRIVALS.length)}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={active === 0}
              aria-label="Previous product"
              className="grid h-11 w-11 place-items-center border border-[color:var(--nova-line-strong)] transition-colors hover:border-volt hover:text-volt disabled:opacity-30">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={active === NEW_ARRIVALS.length - 1}
              aria-label="Next product"
              className="grid h-11 w-11 place-items-center border border-[color:var(--nova-line-strong)] transition-colors hover:border-volt hover:text-volt disabled:opacity-30">
              <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={ref}
        onScroll={onScroll}
        data-cursor="drag"
        data-lenis-prevent
        role="region"
        aria-label="New arrivals carousel"
        tabIndex={0}
        className={cn(
          "no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-[var(--nova-edge)] pb-2",
          dragging && "cursor-grabbing select-none",
        )}>
        {NEW_ARRIVALS.map((product, i) => (
          <div
            key={product.id}
            className="relative w-[86vw] shrink-0 snap-start sm:w-[62vw] lg:w-[44vw] xl:w-[38vw]">
            <div className="group relative">
              <Link
                to={`/product/${product.slug}`}
                onClick={(e) => dragging && e.preventDefault()}
                className="block">
                <SmartImage
                  src={product.images[0]}
                  alt={`${product.brand} ${product.name}`}
                  sizes="(min-width: 1280px) 38vw, (min-width: 640px) 62vw, 86vw"
                  wrapperClassName="aspect-[4/5] w-full bg-ink-soft"
                  className="transition-transform duration-[1100ms] ease-nova group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-transparent to-transparent" />
              </Link>

              <div className="absolute right-4 top-4 z-20" data-cursor="default">
                <WishlistButton product={product} />
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
                <span className="label text-volt">New / {pad(i + 1, 3)}</span>
                <h3 className="display mt-4 text-[clamp(1.6rem,3.2vw,2.4rem)]">{product.name}</h3>
                <p className="meta mt-2 text-paper/70">
                  {product.brand} · {product.descriptor}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <span className="display text-2xl tabular-nums">
                    {formatPrice(product.price)}
                  </span>
                  <StockDot status={product.status} />
                </div>

                <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/product/${product.slug}`}
                    className="label group/d flex items-center gap-2 border-b border-paper/40 pb-1.5 transition-colors hover:border-volt hover:text-volt">
                    Discover
                    <span className="transition-transform duration-500 ease-nova group-hover/d:translate-x-1">
                      →
                    </span>
                  </Link>
                  {product.status !== "sold-out" && (
                    <button
                      type="button"
                      data-cursor="default"
                      onClick={(event) =>
                        addToCart(product, {
                          origin: event.currentTarget.closest(".group") as HTMLElement | null,
                        })
                      }
                      className="label border-b border-transparent pb-1.5 text-[color:var(--nova-muted)] transition-colors hover:border-paper/40 hover:text-paper">
                      Add to bag
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* spec strip — small technical detail under each slide */}
            <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 border-t border-[color:var(--nova-line)] pt-4">
              {product.specs[0]?.items.slice(0, 3).map((item) => (
                <div key={item.label} className="flex items-baseline gap-2">
                  <dt className="label text-[color:var(--nova-muted)]">{item.label}</dt>
                  <dd className="meta">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <p className="edge mx-auto mt-8 max-w-edge">
        <span className="label text-[color:var(--nova-muted)]">Drag, scroll or use the arrows</span>
      </p>
    </section>
  );
}
