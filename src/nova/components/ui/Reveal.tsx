import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE, VIEWPORT, VIEWPORT_EARLY } from "../../lib/motion";
import { cn } from "../../lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  early?: boolean;
}

/** Scroll-triggered entrance. Fires once — nothing on this site re-animates. */
export function Reveal({ children, className, delay = 0, y = 26, early }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={early ? VIEWPORT_EARLY : VIEWPORT}
      transition={{ duration: 0.9, ease: EASE.out, delay }}
      className={className}>
      {children}
    </motion.div>
  );
}

interface TextRevealProps {
  /** One entry per visual line — the mask is per line, which is the whole point. */
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Play immediately instead of waiting for the viewport (hero use). */
  immediate?: boolean;
}

export function TextReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  immediate = false,
}: TextRevealProps) {
  const animation = {
    initial: "hidden" as const,
    ...(immediate
      ? { animate: "show" as const }
      : { whileInView: "show" as const, viewport: VIEWPORT_EARLY }),
  };

  return (
    <motion.span
      {...animation}
      variants={{ hidden: {}, show: { transition: { delayChildren: delay, staggerChildren: stagger } } }}
      className={cn("block", className)}>
      {lines.map((line, i) => (
        <span key={i} className={cn("block overflow-hidden pb-[0.06em]", lineClassName)}>
          <motion.span
            variants={{
              hidden: { y: "115%" },
              show: { y: 0, transition: { duration: 1.05, ease: EASE.out } },
            }}
            className="block will-change-transform">
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Word-by-word entrance for supporting copy. Keeps text selectable. */
export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <motion.p
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_EARLY}
      variants={{ hidden: {}, show: { transition: { delayChildren: delay, staggerChildren: 0.018 } } }}
      className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE.out } },
          }}
          className="inline-block">
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </motion.p>
  );
}
