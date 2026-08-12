import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../../store/store";
import { imageUrl } from "../../data/images";
import { EASE } from "../../lib/motion";
import { usePrefersReducedMotion } from "../../hooks";

/**
 * The physical receipt for "add to bag": the product image detaches, arcs to
 * the bag icon and collapses into it. Skipped entirely under reduced motion —
 * the badge pulse and the toast still carry the message.
 */
export function FlightLayer() {
  const { flights, endFlight, getCartAnchorRect } = useStore();
  const reduced = usePrefersReducedMotion();

  // Nothing to fly under reduced motion — clear the queue so it can't build up.
  useEffect(() => {
    if (!reduced) return;
    flights.forEach((f) => endFlight(f.id));
  }, [reduced, flights, endFlight]);

  if (reduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <AnimatePresence>
        {flights.map((flight) => {
          const target = getCartAnchorRect();
          const toX = target ? target.left + target.width / 2 : window.innerWidth - 48;
          const toY = target ? target.top + target.height / 2 : 48;
          const fromCx = flight.from.x + flight.from.width / 2;
          const fromCy = flight.from.y + flight.from.height / 2;

          // Transform-only animation: no layout is touched while it travels.
          return (
            <motion.img
              key={flight.id}
              src={imageUrl(flight.src, 480, 60)}
              alt=""
              style={{
                left: flight.from.x,
                top: flight.from.y,
                width: flight.from.width,
                height: flight.from.height,
              }}
              initial={{ x: 0, y: 0, scale: 1, opacity: 0.95 }}
              animate={{
                x: toX - fromCx,
                y: toY - fromCy,
                scale: Math.max(0.06, 34 / Math.max(flight.from.width, 1)),
                opacity: 0.1,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: EASE.inOut }}
              onAnimationComplete={() => endFlight(flight.id)}
              className="gpu absolute object-cover"
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/** A single, quiet confirmation strip. Never stacks, never blocks anything. */
export function Toast() {
  const { toast } = useStore();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[95] flex justify-center px-4 pb-6 sm:justify-start sm:px-8"
      aria-live="polite"
      aria-atomic="true">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: EASE.out }}
            className="flex items-center gap-3 border border-[color:var(--nova-line-strong)] bg-ink/90 px-4 py-3 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />
            <span className="label text-paper">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
