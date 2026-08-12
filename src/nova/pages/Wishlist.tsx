import type { Product } from "../types";
import { getProductById } from "../data/products";
import { useStore } from "../store/store";
import { pad } from "../lib/utils";
import { ProductCard } from "../components/product/ProductCard";
import { SectionLabel } from "../components/ui/Bits";
import { TextReveal } from "../components/ui/Reveal";
import { EmptyWishlist } from "../components/ui/States";
import { RecentlyViewed } from "../sections/shared/RecentlyViewed";

export function Wishlist() {
  const { wishlist, hydrated } = useStore();
  const items = wishlist.map(getProductById).filter((p): p is Product => Boolean(p));

  return (
    <>
      <header className="edge mx-auto max-w-edge pb-12 pt-32 sm:pt-40">
        <SectionLabel index="Saved">Wishlist</SectionLabel>
        <h1 className="display display-lg mt-8">
          <TextReveal immediate lines={["Kept for later."]} />
        </h1>
        <p className="mt-6 max-w-[50ch] text-[color:var(--nova-muted)] text-pretty">
          {items.length > 0
            ? `${pad(items.length)} saved on this device. Nothing is reserved until it's in your bag.`
            : "Saved products live here, on this device only — no account, no email required."}
        </p>
      </header>

      <div className="edge mx-auto max-w-edge pb-20">
        {!hydrated ? null : items.length === 0 ? (
          <EmptyWishlist />
        ) : (
          <div className="grid grid-cols-1 items-start gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                ratio={i % 4 === 0 ? "tall" : "portrait"}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 88vw"
              />
            ))}
          </div>
        )}
      </div>

      <RecentlyViewed />
    </>
  );
}
