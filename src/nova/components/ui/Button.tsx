import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { useMagnetic } from "../../hooks";
import { cn } from "../../lib/utils";

/* -------------------------------------------------------------------------- */

/** Wraps any element so it drifts toward the pointer. Pointer-fine only. */
export function Magnetic({
  children,
  strength = 0.3,
  radius = 80,
  className,
}: {
  children: ReactNode;
  strength?: number;
  radius?: number;
  className?: string;
}) {
  const { ref, x, y } = useMagnetic(strength, radius);
  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{ x, y }}
      className={cn("inline-flex", className)}>
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */

type Variant = "solid" | "outline" | "ghost" | "quiet";
type Size = "sm" | "md" | "lg";

const SIZES: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.625rem]",
  md: "h-12 px-6 text-[0.6875rem]",
  lg: "h-16 px-9 text-[0.75rem]",
};

const VARIANTS: Record<Variant, string> = {
  solid: "bg-volt text-ink border border-volt",
  outline: "bg-transparent text-current border border-[color:var(--nova-line-strong)]",
  ghost: "bg-transparent text-current border border-transparent px-0",
  quiet: "bg-[color:var(--nova-ink-soft)] text-current border border-transparent",
};

const SWEEP: Record<Variant, string> = {
  solid: "bg-paper-pure",
  outline: "bg-volt",
  ghost: "bg-transparent",
  quiet: "bg-volt",
};

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
  loading?: boolean;
  done?: boolean;
  full?: boolean;
}

const inner = (
  children: ReactNode,
  { variant = "solid", arrow, loading, done }: CommonProps,
) => (
  <>
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-0 translate-y-full transition-transform duration-[520ms] ease-nova group-hover:translate-y-0 group-focus-visible:translate-y-0",
        SWEEP[variant],
      )}
    />
    <span
      className={cn(
        "relative z-10 flex items-center gap-2.5 transition-colors duration-300",
        variant === "solid" && "group-hover:text-ink",
        variant === "outline" && "group-hover:text-ink",
        variant === "quiet" && "group-hover:text-ink",
      )}>
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.5} aria-hidden="true" />
      ) : done ? (
        <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
      ) : null}
      <span className="translate-y-px">{children}</span>
      {arrow && (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-500 ease-nova group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.25}
          aria-hidden="true"
        />
      )}
    </span>
    {variant === "ghost" && (
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-nova group-hover:origin-left group-hover:scale-x-100"
      />
    )}
  </>
);

const base =
  "group relative inline-flex items-center justify-center overflow-hidden font-mono uppercase tracking-widelabel leading-none select-none disabled:opacity-40 disabled:pointer-events-none";

export type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    variant = "solid",
    size = "md",
    arrow,
    magnetic,
    className,
    loading,
    done,
    full,
    type = "button",
    ...rest
  },
  ref,
) {
  const node = (
    <button
      ref={ref}
      type={type}
      disabled={loading || rest.disabled}
      className={cn(base, SIZES[size], VARIANTS[variant], full && "w-full", className)}
      {...rest}>
      {inner(children, { children, variant, arrow, loading, done })}
    </button>
  );

  return magnetic ? <Magnetic className={cn(full && "w-full")}>{node}</Magnetic> : node;
});

interface LinkButtonProps extends CommonProps {
  to?: string;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function LinkButton({
  children,
  to,
  href,
  variant = "solid",
  size = "md",
  arrow,
  magnetic,
  className,
  full,
  onClick,
  ariaLabel,
}: LinkButtonProps) {
  const classes = cn(base, SIZES[size], VARIANTS[variant], full && "w-full", className);
  const content = inner(children, { children, variant, arrow });

  const node =
    to !== undefined ? (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    ) : (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noreferrer" : undefined}>
        {content}
      </a>
    );

  return magnetic ? <Magnetic className={cn(full && "w-full")}>{node}</Magnetic> : node;
}
