import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { SUGGESTED_SEARCHES, searchProducts } from "../../data/products";
import { useStore } from "../../store/store";
import { useDebounced, useKey, useLockScroll } from "../../hooks";
import { lockSmoothScroll } from "../../hooks/useSmoothScroll";
import { EASE } from "../../lib/motion";
import { formatPrice, pad } from "../../lib/utils";
import { SmartImage } from "../ui/SmartImage";
import { NoResults } from "../ui/States";

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const debounced = useDebounced(query, 160);
  const inputRef = useRef<HTMLInputElement>(null);

  useLockScroll(searchOpen);
  useKey("Escape", () => setSearchOpen(false), searchOpen);

  useEffect(() => {
    lockSmoothScroll(searchOpen);
    if (searchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 420);
      return () => {
        window.clearTimeout(t);
        lockSmoothScroll(false);
      };
    }
    setQuery("");
    return () => lockSmoothScroll(false);
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => searchProducts(debounced).slice(0, 8), [debounced]);
  const hasQuery = debounced.trim().length > 0;

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE.out }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-ink text-paper">
          {/* the panel itself slides, the backdrop only fades */}
          <motion.div
            initial={{ y: -40 }}
            animate={{ y: 0 }}
            exit={{ y: -30 }}
            transition={{ duration: 0.7, ease: EASE.out }}
            className="edge mx-auto flex min-h-full max-w-edge flex-col pb-16 pt-6">
            <div className="flex items-center justify-between">
              <span className="label text-[color:var(--nova-muted)]">Search / NOVA index</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="group flex items-center gap-3">
                <span className="label text-[color:var(--nova-muted)] transition-colors group-hover:text-paper">
                  Close
                </span>
                <span className="grid h-10 w-10 place-items-center border border-[color:var(--nova-line-strong)] transition-colors group-hover:border-volt group-hover:text-volt">
                  <X className="h-4 w-4" strokeWidth={1.25} />
                </span>
              </button>
            </div>

            <motion.h2
              animate={{
                fontSize: hasQuery ? "clamp(1.4rem,3vw,2rem)" : "clamp(2.2rem,7vw,6rem)",
                opacity: hasQuery ? 0.35 : 1,
              }}
              transition={{ duration: 0.6, ease: EASE.out }}
              className="display mt-16 max-w-[14ch] text-balance sm:mt-24">
              What are you looking for?
            </motion.h2>

            <div className="relative mt-10 border-b border-[color:var(--nova-line-strong)] pb-5">
              <label htmlFor="nova-search" className="sr-only">
                Search products
              </label>
              <input
                id="nova-search"
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a brand, product or category"
                autoComplete="off"
                className="display w-full bg-transparent text-[clamp(1.5rem,4vw,3rem)] tracking-tighter2 text-paper placeholder:text-smoke-600 focus-visible:outline-none"
              />
              <motion.span
                className="absolute -bottom-px left-0 h-px w-full origin-left bg-volt"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hasQuery ? 1 : 0 }}
                transition={{ duration: 0.6, ease: EASE.out }}
              />
            </div>

            {/* suggestions */}
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
              <span className="label mr-2 text-[color:var(--nova-muted)]">Suggested</span>
              {SUGGESTED_SEARCHES.map((term, i) => (
                <motion.button
                  key={term}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE.out, delay: 0.25 + i * 0.05 }}
                  onClick={() => setQuery(term)}
                  className="label border border-[color:var(--nova-line-strong)] px-3 py-2 transition-colors hover:border-volt hover:text-volt">
                  {term}
                </motion.button>
              ))}
            </div>

            {/* results */}
            <div className="mt-14 flex-1">
              {hasQuery && results.length === 0 && (
                <NoResults query={debounced} onReset={() => setQuery("")} />
              )}

              <ul className="grid gap-x-10 sm:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {results.map((product, i) => (
                    <motion.li
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.6, ease: EASE.out } }}
                      exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}>
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        data-cursor="view"
                        className="group flex items-center gap-5 border-b border-[color:var(--nova-line)] py-5">
                        <span className="meta w-8 shrink-0 text-[color:var(--nova-muted)]">
                          {pad(i + 1)}
                        </span>
                        <SmartImage
                          src={product.images[0]}
                          alt={product.name}
                          width={480}
                          sizes="80px"
                          wrapperClassName="h-20 w-20 shrink-0"
                          className="transition-transform duration-700 ease-nova group-hover:scale-105"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="label block text-[color:var(--nova-muted)]">
                            {product.brand}
                          </span>
                          <span className="mt-1.5 block truncate font-display text-lg tracking-tighter2">
                            {product.name}
                          </span>
                          <span className="meta mt-1 block text-[color:var(--nova-muted)]">
                            {product.descriptor}
                          </span>
                        </span>
                        <span className="meta shrink-0 tabular-nums">{formatPrice(product.price)}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 -translate-x-1 opacity-0 transition-all duration-500 ease-nova group-hover:translate-x-0 group-hover:opacity-100"
                          strokeWidth={1.25}
                        />
                      </Link>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            <p className="meta mt-14 text-[color:var(--nova-muted)]">
              Press <span className="text-paper">esc</span> to close ·{" "}
              <span className="text-paper">⌘K</span> to reopen
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
