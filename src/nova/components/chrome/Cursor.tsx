import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { usePointerFine, usePrefersReducedMotion } from "../../hooks";

type Mode = "default" | "view" | "drag" | "close" | "zoom" | "hidden";

const LABEL: Partial<Record<Mode, string>> = {
  view: "View",
  drag: "Drag",
  close: "Close",
  zoom: "Zoom",
};

/**
 * Two-part cursor: a hard dot that tracks precisely, and a ring that lags and
 * takes on a label over meaningful targets. Never rendered without a fine
 * pointer, so touch devices keep their native behaviour untouched.
 */
export function Cursor() {
  const fine = usePointerFine();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const [mode, setMode] = useState<Mode>("default");
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.setAttribute("data-cursor", "on");
    return () => document.documentElement.removeAttribute("data-cursor");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target as HTMLElement | null;
      const flagged = target?.closest<HTMLElement>("[data-cursor]");
      if (flagged) {
        setMode((flagged.dataset.cursor as Mode) ?? "default");
        return;
      }
      const interactive = target?.closest("a, button, input, select, textarea, [role='button']");
      setMode(interactive ? "hidden" : "default");
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, visible, x, y]);

  if (!enabled) return null;

  const label = LABEL[mode];
  const ringSize = label ? 84 : mode === "hidden" ? 46 : 30;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden lg:block" aria-hidden="true">
      <motion.div
        className="absolute left-0 top-0 grid place-items-center rounded-full"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}>
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.86 : 1,
            backgroundColor: label ? "#C8FF2E" : "rgba(200,255,46,0)",
            borderColor: label ? "rgba(200,255,46,0)" : "rgba(243,242,237,0.5)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.5 }}
          className="grid place-items-center rounded-full border">
          <AnimatePresence mode="wait">
            {label && (
              <motion.span
                key={label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="label text-ink">
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute left-0 top-0 h-1 w-1 rounded-full bg-paper"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && !label && mode !== "hidden" ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
