import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES } from "../../data/categories";
import { PRODUCTS } from "../../data/products";
import { useIsDesktop } from "../../hooks";
import { cn } from "../../lib/utils";
import { EASE } from "../../lib/motion";
import { SmartImage } from "../../components/ui/SmartImage";
import { SectionLabel } from "../../components/ui/Bits";
import { TextReveal } from "../../components/ui/Reveal";

/**
 * The category index as a piece of typography. Hovering a name doesn't just
 * highlight it — it rebuilds the stage beside it around that category.
 */
export function CategoryStage() {
  const [active, setActive] = useState<number | null>(null);
  const desktop = useIsDesktop();
  const current = active === null ? CATEGORIES[0] : CATEGORIES[active];
  const countFor = (id: string) => PRODUCTS.filter((p) => p.category === id).length;

  return (
    <section
      aria-labelledby="categories-heading"
      className="edge mx-auto max-w-edge border-t border-[color:var(--nova-line)] py-24 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <SectionLabel index="06">Categories</SectionLabel>
          <h2 id="categories-heading" className="display display-md mt-8 max-w-[16ch]">
            <TextReveal lines={["Eight ways in."]} />
          </h2>
        </div>
        <p className="meta max-w-[30ch] text-[color:var(--nova-muted)] text-pretty">
          {current.line}
        </p>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-20">
        {/* the index */}
        <ul onMouseLeave={() => setActive(null)}>
          {CATEGORIES.map((category, i) => (
            <li key={category.id} className="border-b border-[color:var(--nova-line)] first:border-t">
              <Link
                to={`/shop/${category.id}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-cursor="view"
                className="group flex items-center justify-between gap-6 py-4 sm:py-5">
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span
                    className={cn(
                      "label transition-colors duration-300",
                      active === i ? "text-volt" : "text-[color:var(--nova-muted)]",
                    )}>
                    {category.index}
                  </span>
                  <motion.span
                    animate={{ x: desktop && active === i ? 16 : 0 }}
                    transition={{ duration: 0.6, ease: EASE.out }}
                    className={cn(
                      "display text-[clamp(1.8rem,6.5vw,4.2rem)] leading-none",
                      desktop && "text-outline text-outline-hover",
                    )}>
                    {category.name.toUpperCase()}
                  </motion.span>
                </span>

                <span className="meta shrink-0 text-[color:var(--nova-muted)]">
                  {String(countFor(category.id)).padStart(2, "0")}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* the stage */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-soft lg:sticky lg:top-28">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.8, ease: EASE.out }}
              className="absolute inset-0">
              <SmartImage
                src={current.image}
                alt={current.name}
                sizes="(min-width: 1024px) 38vw, 92vw"
                wrapperClassName="h-full w-full"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-deep/80 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
            <div>
              <span className="label text-volt">{current.index}</span>
              <p className="display mt-3 text-2xl">{current.name}</p>
            </div>
            <Link
              to={`/shop/${current.id}`}
              className="label border-b border-paper/40 pb-1.5 transition-colors hover:border-volt hover:text-volt">
              Enter →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
