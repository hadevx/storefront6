import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "../../lib/motion";

/**
 * A route change reads as one continuous surface: the outgoing page lifts and
 * fades, a volt line sweeps the top edge, and the incoming page settles in.
 */
export function RouteSweep() {
  const { pathname } = useLocation();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    const timer = window.setTimeout(() => setActive(false), 720);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[99] h-px" aria-hidden="true">
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ scaleX: 0, transformOrigin: "left" }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0, transformOrigin: "right" }}
            transition={{ duration: 0.5, ease: EASE.inOut }}
            className="h-full w-full bg-volt"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export function PageShell({ children, id }: { children: ReactNode; id: string }) {
  return (
    <motion.div
      key={id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: EASE.out }}>
      {children}
    </motion.div>
  );
}
