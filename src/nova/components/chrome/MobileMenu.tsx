import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { CATEGORIES } from "../../data/categories";
import { useStore } from "../../store/store";
import { useFocusTrap, useKey, useLockScroll } from "../../hooks";
import { lockSmoothScroll } from "../../hooks/useSmoothScroll";
import { EASE } from "../../lib/motion";
import { pad } from "../../lib/utils";

const PRIMARY = [
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/new", label: "New arrivals" },
  { to: "/collections", label: "Collections" },
  { to: "/wishlist", label: "Wishlist" },
];

export function MobileMenu() {
  const { menuOpen, setMenuOpen, setSearchOpen } = useStore();
  const location = useLocation();
  const trapRef = useFocusTrap<HTMLDivElement>(menuOpen);

  useLockScroll(menuOpen);
  useKey("Escape", () => setMenuOpen(false), menuOpen);

  useEffect(() => {
    lockSmoothScroll(menuOpen);
    return () => lockSmoothScroll(false);
  }, [menuOpen]);

  // Any navigation closes the sheet.
  useEffect(() => setMenuOpen(false), [location.pathname, setMenuOpen]);

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          ref={trapRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE.inOut }}
          className="fixed inset-0 z-[85] flex flex-col overflow-y-auto bg-ink text-paper lg:hidden">
          <div className="edge flex h-[4.75rem] shrink-0 items-center justify-between">
            <span className="display text-[1.35rem] leading-none">NOVA</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center border border-[color:var(--nova-line-strong)]">
              <X className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>

          <nav aria-label="Mobile" className="edge flex flex-1 flex-col justify-center py-10">
            <ul>
              {PRIMARY.map((item, i) => (
                <li key={item.to} className="overflow-hidden border-b border-[color:var(--nova-line)]">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: EASE.out, delay: 0.18 + i * 0.06 }}>
                    <Link
                      to={item.to}
                      className="flex items-baseline gap-4 py-4 active:text-volt">
                      <span className="label text-[color:var(--nova-muted)]">{pad(i + 1)}</span>
                      <span className="display text-[clamp(2.2rem,11vw,3.4rem)]">{item.label}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>

            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              onClick={() => {
                setMenuOpen(false);
                window.setTimeout(() => setSearchOpen(true), 320);
              }}
              className="label mt-10 flex h-14 items-center justify-between border border-[color:var(--nova-line-strong)] px-5 text-[color:var(--nova-muted)]">
              Search the index
              <span className="text-volt">↗</span>
            </motion.button>
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="edge border-t border-[color:var(--nova-line)] py-8">
            <span className="label text-[color:var(--nova-muted)]">Categories</span>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  to={`/shop/${category.id}`}
                  className="meta text-[color:var(--nova-muted)] active:text-volt">
                  {category.name}
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
