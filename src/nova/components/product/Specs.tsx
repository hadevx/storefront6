import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SpecGroup } from "../../types";
import { cn } from "../../lib/utils";
import { EASE, VIEWPORT_EARLY } from "../../lib/motion";
import { SectionLabel } from "../ui/Bits";

/**
 * Specifications as a switchboard rather than a table: pick a system on the
 * left, its numbers arrive on the right at display scale.
 */
export function Specs({ groups }: { groups: SpecGroup[] }) {
  const [active, setActive] = useState(0);
  const group = groups[active];

  if (!group) return null;

  return (
    <section
      aria-labelledby="specs-heading"
      className="edge mx-auto max-w-edge border-t border-[color:var(--nova-line)] py-20 sm:py-28">
      <SectionLabel index="Specs">Under the surface</SectionLabel>
      <h2 id="specs-heading" className="sr-only">
        Specifications
      </h2>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        {/* systems */}
        <ul role="tablist" aria-label="Specification groups" className="flex flex-col">
          {groups.map((entry, i) => (
            <li key={entry.title} className="border-b border-[color:var(--nova-line)] first:border-t">
              <button
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="group flex w-full items-center justify-between gap-4 py-4 text-left">
                <span
                  className={cn(
                    "display text-[clamp(1.5rem,4vw,2.6rem)] leading-none transition-colors duration-500",
                    i === active ? "text-paper" : "text-smoke-600 group-hover:text-paper/70",
                  )}>
                  {entry.title.toUpperCase()}
                </span>
                <span
                  className={cn(
                    "label transition-colors",
                    i === active ? "text-volt" : "text-[color:var(--nova-muted)]",
                  )}>
                  {String(entry.items.length).padStart(2, "0")}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* values */}
        <div className="min-h-[18rem]">
          <AnimatePresence mode="wait">
            <motion.dl
              key={group.title}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.18 } }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
              className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {group.items.map((item) => (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 22 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE.out } },
                  }}
                  className="border-t border-[color:var(--nova-line)] pt-5">
                  <dt className="label text-[color:var(--nova-muted)]">{item.label}</dt>
                  <dd className="mt-3 font-display text-[clamp(1.3rem,2.4vw,1.9rem)] leading-tight tracking-tighter2">
                    {item.value}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </AnimatePresence>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_EARLY}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="meta mt-12 text-[color:var(--nova-muted)]">
            Figures supplied by the manufacturer and verified in house where measurable.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
