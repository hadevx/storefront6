import { PRODUCTS } from "../../data/products";
import { LinkButton } from "../../components/ui/Button";
import { SectionLabel } from "../../components/ui/Bits";
import { TextReveal } from "../../components/ui/Reveal";
import { ProductCard } from "../../components/product/ProductCard";

const RATIOS = ["portrait", "tall", "square", "tall", "square", "portrait"] as const;

/** A grid — but the cards are three different heights, so it never flattens. */
export function Selection() {
  const picks = PRODUCTS.filter((p) => p.rating >= 4.7).slice(4, 10);

  return (
    <section
      aria-labelledby="selection-heading"
      className="edge mx-auto max-w-edge border-t border-[color:var(--nova-line)] py-24 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <SectionLabel index="07">Chosen this month</SectionLabel>
          <h2 id="selection-heading" className="display display-md mt-8">
            <TextReveal lines={["Things we'd", "buy ourselves."]} />
          </h2>
        </div>
        <LinkButton to="/shop" variant="ghost" size="md" arrow>
          Browse everything
        </LinkButton>
      </div>

      <div className="mt-16 grid grid-cols-1 items-start gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i}
            ratio={RATIOS[i % RATIOS.length]}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 88vw"
          />
        ))}
      </div>
    </section>
  );
}
