import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { CATEGORIES } from "../data/categories";
import { PRODUCTS } from "../data/products";
import { useIsDesktop, usePointerFine, usePrefersReducedMotion } from "../hooks";
import { cn } from "../lib/utils";
import { EASE } from "../lib/motion";
import { SmartImage } from "../components/ui/SmartImage";
import { SectionLabel } from "../components/ui/Bits";
import { TextReveal } from "../components/ui/Reveal";

/**
 * The category index, given a whole page: a list of names at poster scale with
 * the category's image tethered to the pointer. Touch gets a plain, fast list
 * with the images inline instead.
 */
export function Categories() {
  const [active, setActive] = useState<number | null>(null);
  const desktop = useIsDesktop();
  const fine = usePointerFine();
  const reduced = usePrefersReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 200, damping: 26, mass: 0.6 });
  const y = useSpring(py, { stiffness: 200, damping: 26, mass: 0.6 });

  const follow = (event: React.PointerEvent) => {
    if (!fine || reduced) return;
    px.set(event.clientX);
    py.set(event.clientY);
  };

  const countFor = (id: string) => PRODUCTS.filter((p) => p.category === id).length;
  const showFloater = desktop && fine && !reduced && active !== null;

  return (
    <>
      <header className="edge mx-auto max-w-edge pb-16 pt-32 sm:pt-40">
        <SectionLabel index="Index">Categories</SectionLabel>
        <h1 className="display display-lg mt-8 max-w-[13ch]">
          <TextReveal immediate lines={["Eight rooms.", "One standard."]} />
        </h1>
        <p className="mt-6 max-w-[52ch] text-[color:var(--nova-muted)] text-pretty">
          Each category is capped deliberately. When something new earns a place, something else
          leaves.
        </p>
      </header>

      <ul
        ref={listRef}
        onPointerMove={follow}
        onPointerLeave={() => setActive(null)}
        className="edge mx-auto max-w-edge pb-24">
        {CATEGORIES.map((category, i) => (
          <li
            key={category.id}
            className="border-b border-[color:var(--nova-line)] first:border-t">
            <Link
              to={`/shop/${category.id}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              data-cursor={desktop ? "view" : undefined}
              className="group grid gap-4 py-7 sm:py-9 lg:grid-cols-[2.5rem_1fr_18rem_7rem] lg:items-center lg:gap-10">
              <span
                className={cn(
                  "label transition-colors duration-300",
                  active === i ? "text-volt" : "text-[color:var(--nova-muted)]",
                )}>
                {category.index}
              </span>

              <motion.span
                animate={{ x: desktop && active === i ? 20 : 0 }}
                transition={{ duration: 0.6, ease: EASE.out }}
                className={cn(
                  "display text-[clamp(2rem,7.5vw,5rem)] leading-none",
                  desktop && "text-outline text-outline-hover",
                )}>
                {category.name.toUpperCase()}
              </motion.span>

              {/* inline image — the mobile answer to the floating preview */}
              <span className="stage block aspect-[16/9] w-full overflow-hidden lg:hidden">
                <SmartImage
                  src={category.image}
                  alt={category.name}
                  sizes="92vw"
                  wrapperClassName="h-full w-full"
                />
              </span>

              <span className="meta text-[color:var(--nova-muted)] text-pretty">
                {category.line}
              </span>

              <span className="meta text-[color:var(--nova-muted)] lg:text-right">
                {String(countFor(category.id)).padStart(2, "0")} products
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* pointer-tethered preview */}
      <div className="pointer-events-none fixed inset-0 z-40 hidden lg:block" aria-hidden="true">
        <motion.div
          style={{ x, y, translateX: "-50%", translateY: "-50%" }}
          className="absolute left-0 top-0">
          <AnimatePresence mode="wait">
            {showFloater && (
              <motion.div
                key={CATEGORIES[active].id}
                initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: EASE.out }}
                className="h-[22rem] w-[17rem] overflow-hidden">
                <SmartImage
                  src={CATEGORIES[active].image}
                  alt=""
                  sizes="280px"
                  width={768}
                  wrapperClassName="h-full w-full"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}
