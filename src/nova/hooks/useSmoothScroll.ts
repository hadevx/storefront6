import { useEffect } from "react";
import Lenis from "lenis";
import { usePointerFine, usePrefersReducedMotion } from "./index";

let instance: Lenis | null = null;

/** Overlays call this so the page underneath stops moving while they're open. */
export function lockSmoothScroll(locked: boolean) {
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}

export function scrollToTop(immediate = false) {
  if (instance) instance.scrollTo(0, { immediate });
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
}

/**
 * Momentum scrolling, but only where it's an improvement: touch devices already
 * have excellent native inertia, and reduced-motion users have opted out.
 */
export function useSmoothScroll() {
  const fine = usePointerFine();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!fine || reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.6,
      autoRaf: true,
    });

    instance = lenis;
    document.documentElement.classList.add("lenis", "lenis-smooth");

    return () => {
      lenis.destroy();
      instance = null;
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };
  }, [fine, reduced]);
}
