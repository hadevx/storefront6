import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import type { CategoryId, Filters, SortKey } from "../types";
import { PRODUCTS } from "../data/products";
import { CATEGORIES, CATEGORY_MAP } from "../data/categories";
import { useFocusTrap, useKey, useLockScroll } from "../hooks";
import { lockSmoothScroll } from "../hooks/useSmoothScroll";
import { cn, pad } from "../lib/utils";
import { EASE } from "../lib/motion";
import { EMPTY_FILTERS, FilterPanel, countActive } from "../components/shop/Filters";
import { ProductCard } from "../components/product/ProductCard";
import { GridSkeleton, NoResults } from "../components/ui/States";
import { SectionLabel } from "../components/ui/Bits";
import { TextReveal } from "../components/ui/Reveal";
import { RecentlyViewed } from "../sections/shared/RecentlyViewed";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "newest", label: "Newest" },
  { key: "price-asc", label: "Price ↑" },
  { key: "price-desc", label: "Price ↓" },
  { key: "rating", label: "Rating" },
];

const CATEGORY_COUNTS = CATEGORIES.reduce<Record<string, number>>((acc, c) => {
  acc[c.id] = PRODUCTS.filter((p) => p.category === c.id).length;
  return acc;
}, {});

export function Shop({ mode }: { mode?: "new" }) {
  const { category } = useParams<{ category: string }>();
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortKey>(mode === "new" ? "newest" : "featured");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const sheetRef = useFocusTrap<HTMLDivElement>(sheetOpen);
  useLockScroll(sheetOpen);
  useKey("Escape", () => setSheetOpen(false), sheetOpen);
  useEffect(() => {
    lockSmoothScroll(sheetOpen);
    return () => lockSmoothScroll(false);
  }, [sheetOpen]);

  // Route category seeds the filter set rather than living beside it.
  useEffect(() => {
    setFilters({
      ...EMPTY_FILTERS,
      categories: category ? [category as CategoryId] : [],
    });
  }, [category]);

  // A short, honest fetch window so the loading state is a real state.
  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 340);
    return () => window.clearTimeout(timer);
  }, [category, mode]);

  const results = useMemo(() => {
    let list = PRODUCTS.filter((product) => {
      if (filters.categories.length && !filters.categories.includes(product.category)) return false;
      if (filters.brands.length && !filters.brands.includes(product.brand)) return false;
      if (filters.features.length && !filters.features.every((f) => product.features.includes(f)))
        return false;
      if (product.price > filters.maxPrice) return false;
      if (product.rating < filters.minRating) return false;
      if (filters.inStockOnly && product.status === "sold-out") return false;
      return true;
    });

    if (mode === "new") {
      list = list.filter((p) => +new Date(p.released) > +new Date("2025-01-01"));
    }

    const sorted = [...list];
    switch (sort) {
      case "newest":
        sorted.sort((a, b) => +new Date(b.released) - +new Date(a.released));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return sorted;
  }, [filters, sort, mode]);

  const activeCategory = category ? CATEGORY_MAP[category as CategoryId] : undefined;
  const active = countActive(filters);

  const title = mode === "new" ? "New arrivals" : (activeCategory?.name ?? "Everything");
  const intro =
    mode === "new"
      ? "Everything added to the index this year, newest first."
      : (activeCategory?.line ??
        "The complete index. Thirty-eight products, nineteen brands, one standard.");

  return (
    <>
      {/* masthead */}
      <header className="edge mx-auto max-w-edge pb-12 pt-32 sm:pt-40">
        <SectionLabel index={mode === "new" ? "New" : (activeCategory?.index ?? "Index")}>
          {mode === "new" ? "Just landed" : "Shop"}
        </SectionLabel>
        <h1 className="display display-lg mt-8">
          <TextReveal immediate lines={[title]} />
        </h1>
        <p className="mt-6 max-w-[52ch] text-[color:var(--nova-muted)] text-pretty">{intro}</p>
      </header>

      {/* toolbar */}
      <div className="sticky top-[3.75rem] z-30 border-y border-[color:var(--nova-line)] bg-ink/85 backdrop-blur-xl">
        <div className="edge mx-auto flex max-w-edge items-center justify-between gap-4 py-3.5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="label flex items-center gap-2.5 border border-[color:var(--nova-line-strong)] px-3.5 py-2.5 transition-colors hover:border-volt hover:text-volt lg:hidden">
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
              Filters
              {active > 0 && <span className="text-volt">({active})</span>}
            </button>
            <span className="meta text-[color:var(--nova-muted)]">
              <span className="text-paper">{pad(results.length)}</span> results
            </span>
            {active > 0 && (
              <button
                type="button"
                onClick={() => setFilters(EMPTY_FILTERS)}
                className="label hidden text-[color:var(--nova-muted)] underline-offset-4 transition-colors hover:text-volt hover:underline sm:inline">
                Clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="nova-sort" className="label hidden text-[color:var(--nova-muted)] sm:inline">
              Sort
            </label>
            <div className="relative">
              <select
                id="nova-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="label cursor-pointer appearance-none border-b border-[color:var(--nova-line-strong)] bg-transparent py-2 pl-1 pr-7 text-paper transition-colors hover:border-volt">
                {SORTS.map((option) => (
                  <option key={option.key} value={option.key} className="bg-ink text-paper">
                    {option.label}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[color:var(--nova-muted)]">
                ▾
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* body */}
      <div className="edge mx-auto grid max-w-edge gap-x-12 pb-24 pt-12 lg:grid-cols-[16rem_1fr]">
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-32 max-h-[calc(100svh-10rem)] overflow-y-auto pr-2" data-lenis-prevent>
            <div className="flex items-center justify-between pb-2">
              <span className="label">Refine</span>
              {active > 0 && (
                <button
                  type="button"
                  onClick={() => setFilters(EMPTY_FILTERS)}
                  className="label text-volt underline-offset-4 hover:underline">
                  Reset
                </button>
              )}
            </div>
            <FilterPanel filters={filters} onChange={setFilters} counts={CATEGORY_COUNTS} />
          </div>
        </aside>

        <div>
          <h2 className="sr-only">Products</h2>
          {loading ? (
            <GridSkeleton count={6} />
          ) : results.length === 0 ? (
            <NoResults onReset={() => setFilters(EMPTY_FILTERS)} />
          ) : (
            <motion.div
              // Re-keying on the result signature gives the whole grid one
              // clean cross-fade instead of per-card exit animations.
              key={results.map((p) => p.id).join("|")}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE.out }}
              className="grid grid-cols-1 items-start gap-x-6 gap-y-16 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  ratio={i % 5 === 0 ? "tall" : i % 3 === 0 ? "square" : "portrait"}
                  priority={i < 3}
                  sizes="(min-width: 1280px) 26vw, (min-width: 640px) 44vw, 88vw"
                />
              ))}
            </motion.div>
          )}
        </div>
      </div>

      <RecentlyViewed />

      {/* mobile bottom sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheetOpen(false)}
              className="fixed inset-0 z-[75] bg-ink-deep/70 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              ref={sheetRef}
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              data-lenis-prevent
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.6, ease: EASE.out }}
              className="fixed inset-x-0 bottom-0 z-[76] flex max-h-[86svh] flex-col border-t border-[color:var(--nova-line-strong)] bg-ink lg:hidden">
              <div className="flex items-center justify-between border-b border-[color:var(--nova-line)] px-5 py-4">
                <span className="display text-xl">Filters</span>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close filters"
                  className="grid h-10 w-10 place-items-center">
                  <X className="h-4 w-4" strokeWidth={1.25} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5">
                <FilterPanel filters={filters} onChange={setFilters} counts={CATEGORY_COUNTS} />
              </div>

              <div className="flex gap-3 border-t border-[color:var(--nova-line)] p-5">
                <button
                  type="button"
                  onClick={() => setFilters(EMPTY_FILTERS)}
                  className={cn(
                    "label h-12 flex-1 border border-[color:var(--nova-line-strong)] transition-colors",
                    active === 0 && "opacity-40",
                  )}>
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="label h-12 flex-[2] bg-volt text-ink">
                  Show {pad(results.length)} results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
