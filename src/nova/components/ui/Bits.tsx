import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView } from "framer-motion";
import { Minus, Plus, Star } from "lucide-react";
import type { StockStatus } from "../../types";
import { cn, formatCount } from "../../lib/utils";
import { EASE } from "../../lib/motion";

/* ------------------------------- section label ---------------------------- */

export function SectionLabel({
  index,
  children,
  className,
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3 text-[color:var(--nova-muted)]", className)}>
      {index && <span className="label text-volt">{index}</span>}
      <span className="h-px w-8 bg-[color:var(--nova-line-strong)]" aria-hidden="true" />
      <span className="label">{children}</span>
    </div>
  );
}

/* ---------------------------------- badge --------------------------------- */

export function Badge({
  children,
  tone = "line",
  className,
}: {
  children: ReactNode;
  tone?: "line" | "volt" | "solid";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "label inline-flex h-6 items-center px-2.5 leading-none",
        tone === "line" && "border border-[color:var(--nova-line-strong)]",
        tone === "volt" && "bg-volt text-ink",
        tone === "solid" && "bg-ink text-paper",
        className,
      )}>
      {children}
    </span>
  );
}

/* --------------------------------- rating --------------------------------- */

export function Rating({
  value,
  reviews,
  compact = false,
  className,
}: {
  value: number;
  reviews?: number;
  compact?: boolean;
  className?: string;
}) {
  const rounded = Math.round(value);
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="sr-only">
        Rated {value} out of 5{reviews ? ` from ${reviews} reviews` : ""}
      </span>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn("h-3 w-3", i < rounded ? "fill-volt text-volt" : "text-smoke-600")}
            strokeWidth={1}
          />
        ))}
      </span>
      <span className="meta text-[color:var(--nova-muted)]" aria-hidden="true">
        {value.toFixed(1)}
        {!compact && reviews ? ` · ${formatCount(reviews)}` : ""}
      </span>
    </div>
  );
}

/* -------------------------------- stock dot ------------------------------- */

const STOCK_COPY: Record<StockStatus, string> = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  preorder: "Pre-order",
  "sold-out": "Sold out",
};

export function StockDot({ status, className }: { status: StockStatus; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "in-stock" && "bg-volt",
          status === "low-stock" && "animate-blink bg-volt",
          status === "preorder" && "bg-smoke-400",
          status === "sold-out" && "bg-smoke-600",
        )}
      />
      <span className="label text-[color:var(--nova-muted)]">{STOCK_COPY[status]}</span>
    </span>
  );
}

/* --------------------------------- counter -------------------------------- */

/** Counts up once when scrolled into view. Tabular figures, so nothing jitters. */
export function Counter({
  to,
  suffix = "",
  prefix = "",
  duration = 1.8,
  className,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE.out,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {Math.round(display).toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* --------------------------------- marquee -------------------------------- */

export function Marquee({
  items,
  className,
  speed = "normal",
  separator = "◆",
}: {
  items: string[];
  className?: string;
  speed?: "normal" | "fast";
  separator?: string;
}) {
  const run = [...items, ...items];
  return (
    <div className={cn("relative flex overflow-hidden", className)} aria-hidden="true">
      <div
        className={cn(
          "flex w-max shrink-0 items-center gap-10 pr-10",
          speed === "fast" ? "animate-marquee-fast" : "animate-marquee",
        )}>
        {run.map((item, i) => (
          <span key={i} className="label flex items-center gap-10 whitespace-nowrap">
            {item}
            <span className="text-volt">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- quantity stepper --------------------------- */

export function QuantityStepper({
  value,
  onChange,
  max = 10,
  label = "Quantity",
  className,
}: {
  value: number;
  onChange: (next: number) => void;
  max?: number;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex h-12 items-center border border-[color:var(--nova-line-strong)]",
        className,
      )}>
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className="grid h-full w-11 place-items-center transition-colors hover:text-volt disabled:opacity-30">
        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
      <span className="meta w-8 select-none text-center" aria-live="polite">
        {String(value).padStart(2, "0")}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
        className="grid h-full w-11 place-items-center transition-colors hover:text-volt disabled:opacity-30">
        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}

/* ---------------------------- scroll progress ----------------------------- */

export function ScrollProgress({ progress }: { progress: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[color:var(--nova-line)]"
      aria-hidden="true">
      <motion.div
        className="h-full origin-left bg-volt"
        style={{ scaleX: progress }}
        transition={{ duration: 0 }}
      />
    </div>
  );
}

/* --------------------------------- spinner -------------------------------- */

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        "block h-4 w-4 animate-spin rounded-full border border-current border-t-transparent",
        className,
      )}
    />
  );
}
