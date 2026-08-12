import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCartDetail, useStore } from "../../store/store";
import { useFocusTrap, useKey, useLockScroll } from "../../hooks";
import { lockSmoothScroll } from "../../hooks/useSmoothScroll";
import { EASE } from "../../lib/motion";
import { cn, formatPrice, pad } from "../../lib/utils";
import { SmartImage } from "../ui/SmartImage";
import { QuantityStepper } from "../ui/Bits";
import { Button } from "../ui/Button";
import { EmptyCart } from "../ui/States";

const FREE_SHIPPING = 500;

export function CartDrawer() {
  const { cartOpen, setCartOpen, subtotal, setQuantity, removeLine, count } = useStore();
  const lines = useCartDetail();
  const navigate = useNavigate();
  const trapRef = useFocusTrap<HTMLDivElement>(cartOpen);

  useLockScroll(cartOpen);
  useKey("Escape", () => setCartOpen(false), cartOpen);

  useEffect(() => {
    lockSmoothScroll(cartOpen);
    return () => lockSmoothScroll(false);
  }, [cartOpen]);

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const shippingProgress = Math.min(1, subtotal / FREE_SHIPPING);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE.out }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[70] bg-ink-deep/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            ref={trapRef}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: EASE.out }}
            className="fixed inset-y-0 right-0 z-[71] flex w-full max-w-[34rem] flex-col border-l border-[color:var(--nova-line)] bg-ink text-paper">
            {/* head */}
            <div className="flex items-center justify-between border-b border-[color:var(--nova-line)] px-6 py-5 sm:px-8">
              <div className="flex items-baseline gap-3">
                <h2 className="display text-2xl">Bag</h2>
                <span className="meta text-[color:var(--nova-muted)]">{pad(count)}</span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="grid h-10 w-10 place-items-center transition-colors hover:text-volt">
                <X className="h-4 w-4" strokeWidth={1.25} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex-1 overflow-y-auto px-6 sm:px-8">
                <EmptyCart onClose={() => setCartOpen(false)} />
              </div>
            ) : (
              <>
                {/* shipping meter */}
                <div className="border-b border-[color:var(--nova-line)] px-6 py-4 sm:px-8">
                  <div className="flex items-center justify-between">
                    <span className="label text-[color:var(--nova-muted)]">
                      {remaining > 0 ? `${formatPrice(remaining)} to free shipping` : "Free shipping unlocked"}
                    </span>
                    <span className="meta text-volt">{Math.round(shippingProgress * 100)}%</span>
                  </div>
                  <div className="mt-3 h-px w-full bg-[color:var(--nova-line)]">
                    <motion.div
                      className="h-px origin-left bg-volt"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: shippingProgress }}
                      transition={{ duration: 0.8, ease: EASE.out }}
                    />
                  </div>
                </div>

                <ul className="flex-1 overflow-y-auto px-6 sm:px-8">
                  <AnimatePresence initial={false}>
                    {lines.map(({ line, product }) => (
                      <motion.li
                        key={line.key}
                        layout
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24, height: 0, marginTop: 0, marginBottom: 0 }}
                        transition={{ duration: 0.45, ease: EASE.out }}
                        className="flex gap-5 border-b border-[color:var(--nova-line)] py-6 last:border-b-0">
                        <SmartImage
                          src={product.images[0]}
                          alt={product.name}
                          width={480}
                          sizes="96px"
                          wrapperClassName="h-28 w-24 shrink-0 bg-ink-soft"
                          className="object-cover"
                        />

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p className="label text-[color:var(--nova-muted)]">{product.brand}</p>
                              <p className="mt-1.5 truncate font-display text-base tracking-tighter2">
                                {product.name}
                              </p>
                              <p className="meta mt-1 text-[color:var(--nova-muted)]">
                                {line.color} · {line.variant}
                              </p>
                            </div>
                            <span className="meta shrink-0 tabular-nums">
                              {formatPrice(line.unitPrice * line.quantity)}
                            </span>
                          </div>

                          <div className="mt-auto flex items-center justify-between pt-4">
                            <QuantityStepper
                              value={line.quantity}
                              onChange={(next) => setQuantity(line.key, next)}
                              className="h-9"
                            />
                            <button
                              type="button"
                              onClick={() => removeLine(line.key)}
                              className="label text-[color:var(--nova-muted)] underline-offset-4 transition-colors hover:text-volt hover:underline">
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                {/* foot */}
                <div className="border-t border-[color:var(--nova-line)] px-6 py-6 sm:px-8">
                  <div className="flex items-end justify-between">
                    <span className="label text-[color:var(--nova-muted)]">Subtotal</span>
                    <motion.span
                      key={subtotal}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: EASE.out }}
                      className="display text-3xl tabular-nums">
                      {formatPrice(subtotal)}
                    </motion.span>
                  </div>
                  <p className="meta mt-2 text-[color:var(--nova-muted)]">
                    Duties and taxes calculated at checkout.
                  </p>

                  <Button
                    full
                    size="lg"
                    className="mt-6"
                    arrow
                    onClick={() => {
                      setCartOpen(false);
                      navigate("/checkout");
                    }}>
                    Checkout
                  </Button>

                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className={cn(
                      "label mt-4 w-full py-2 text-[color:var(--nova-muted)] transition-colors hover:text-paper",
                    )}>
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
