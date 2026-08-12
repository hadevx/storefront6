import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";
import { EASE } from "../../lib/motion";
import { LinkButton } from "./Button";

/**
 * Empty, missing and broken are designed states here, not afterthoughts. They
 * all share one composition: index, rule, statement, one way forward.
 */
export function StateBlock({
  index,
  title,
  body,
  action,
  className,
  children,
}: {
  index: string;
  title: ReactNode;
  body: string;
  action?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE.out }}
      className={cn("flex flex-col items-start py-20 sm:py-28", className)}>
      <span className="label text-volt">{index}</span>
      <span className="my-6 h-px w-full max-w-[9rem] bg-[color:var(--nova-line-strong)]" />
      <h2 className="display display-sm max-w-[16ch] text-balance">{title}</h2>
      <p className="mt-5 max-w-[46ch] text-[color:var(--nova-muted)] text-pretty">{body}</p>
      {children}
      {action && <div className="mt-9">{action}</div>}
    </motion.div>
  );
}

export function EmptyCart({ onClose }: { onClose?: () => void }) {
  return (
    <StateBlock
      index="Empty / 00"
      title={<>Nothing in the bag yet.</>}
      body="When something earns its place, it will appear here. Start with the pieces we would buy ourselves."
      action={
        <LinkButton to="/shop" variant="outline" size="md" arrow onClick={onClose}>
          Explore collection
        </LinkButton>
      }
    />
  );
}

export function EmptyWishlist() {
  return (
    <StateBlock
      index="Saved / 00"
      title={<>Nothing saved.</>}
      body="Tap the marker on any product to keep it here while you decide. Your list stays on this device."
      action={
        <LinkButton to="/shop" variant="outline" size="md" arrow>
          Browse everything
        </LinkButton>
      }
    />
  );
}

export function NoResults({ query, onReset }: { query?: string; onReset?: () => void }) {
  return (
    <StateBlock
      index="Results / 00"
      title={
        query ? (
          <>
            No match for <span className="serif-accent">“{query}”</span>
          </>
        ) : (
          <>No products match those filters.</>
        )
      }
      body="Try a broader term, or clear a filter or two. The catalogue is deliberately small — everything in it was chosen."
      action={
        onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="label border-b border-current pb-1 transition-colors hover:text-volt">
            Clear filters
          </button>
        ) : undefined
      }
    />
  );
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <StateBlock
      index="Error / 500"
      title={<>Something didn't reach us.</>}
      body="The connection dropped somewhere between here and the catalogue. Nothing was lost — try again."
      action={
        onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="label border-b border-current pb-1 transition-colors hover:text-volt">
            Retry request
          </button>
        ) : undefined
      }
    />
  );
}

/* -------------------------------- skeletons ------------------------------- */

export function ProductCardSkeleton({ tall = false }: { tall?: boolean }) {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <div className={cn("skeleton w-full", tall ? "aspect-[3/4]" : "aspect-[4/5]")} />
      <div className="flex flex-col gap-2">
        <div className="skeleton h-2.5 w-16" />
        <div className="skeleton h-4 w-3/5" />
        <div className="skeleton h-3 w-1/3" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="Loading products">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
