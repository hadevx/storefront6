import { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useHeaderState } from "../../hooks";
import { useStore } from "../../store/store";
import { cn, pad } from "../../lib/utils";
import { EASE } from "../../lib/motion";
import { ScrollProgress } from "../ui/Bits";

/* --------------------------- wordmark & nav item -------------------------- */

function Wordmark({ compact }: { compact: boolean }) {
  return (
    <Link to="/" aria-label="NOVA — home" className="group relative flex items-baseline gap-2">
      <motion.span
        animate={{ letterSpacing: compact ? "-0.03em" : "-0.045em" }}
        transition={{ duration: 0.5, ease: EASE.out }}
        className="display text-[1.35rem] leading-none sm:text-[1.6rem]">
        NOVA
      </motion.span>
      <span className="label hidden text-volt sm:inline">®</span>
    </Link>
  );
}

/** The label slides up and its own copy takes its place — one clipped column. */
function NavItem({ to, children }: { to: string; children: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "group relative block whitespace-nowrap",
          isActive ? "text-paper" : "text-[color:var(--nova-muted)]",
        )
      }>
      {({ isActive }) => (
        <>
          <span className="block h-[0.875rem] overflow-hidden">
            <span className="flex flex-col transition-transform duration-500 ease-nova group-hover:-translate-y-1/2 group-focus-visible:-translate-y-1/2">
              <span className="label flex h-[0.875rem] items-center">{children}</span>
              <span aria-hidden="true" className="label flex h-[0.875rem] items-center text-volt">
                {children}
              </span>
            </span>
          </span>
          {isActive && (
            <motion.span
              layoutId="nav-active"
              className="absolute -bottom-2 left-0 h-px w-full bg-volt"
              transition={{ duration: 0.5, ease: EASE.out }}
            />
          )}
        </>
      )}
    </NavLink>
  );
}

function IconButton({
  label,
  onClick,
  children,
  badge,
  anchorRef,
  className,
}: {
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
  badge?: number;
  anchorRef?: (el: HTMLElement | null) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      ref={anchorRef}
      onClick={onClick}
      aria-label={label}
      className={cn(
        "group relative grid h-10 w-10 place-items-center text-paper transition-colors hover:text-volt",
        className,
      )}>
      {children}
      {badge !== undefined && badge > 0 && (
        <span className="meta absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center bg-volt px-1 text-[0.5625rem] leading-none text-ink">
          {pad(badge)}
        </span>
      )}
    </button>
  );
}

/* --------------------------------- header --------------------------------- */

export function Header() {
  const { scrolled, hidden, progress } = useHeaderState();
  const { count, wishlist, setCartOpen, setSearchOpen, setMenuOpen, pulse, registerCartAnchor } =
    useStore();
  const location = useLocation();

  // ⌘K / Ctrl+K opens search from anywhere.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const onDark = true;

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.55, ease: EASE.out }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,backdrop-filter,border-color] duration-500",
        scrolled
          ? "border-[color:var(--nova-line)] bg-ink/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
        onDark && "text-paper",
      )}>
      <a
        href="#main"
        className="sr-only-focusable label absolute left-4 top-4 z-10 bg-volt px-3 py-2 text-ink">
        Skip to content
      </a>

      <div
        className={cn(
          "edge relative mx-auto flex max-w-edge items-center justify-between transition-[height] duration-500 ease-nova",
          scrolled ? "h-[3.75rem]" : "h-[4.75rem] sm:h-[5.5rem]",
        )}>
        {/* left */}
        <div className="flex shrink-0 items-center gap-6 xl:gap-10">
          <Wordmark compact={scrolled} />
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            <NavItem to="/shop">Shop</NavItem>
            <NavItem to="/categories">Categories</NavItem>
            <NavItem to="/new">New arrivals</NavItem>
            <NavItem to="/collections">Collections</NavItem>
          </nav>
        </div>

        {/* centre marker — taken out of the flow so it can never squeeze the nav */}
        <div className="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 xl:block">
          <AnimatePresence mode="wait">
            <motion.span
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE.out }}
              className="label block text-[color:var(--nova-muted)]">
              {location.pathname === "/" ? "Index" : location.pathname.slice(1).split("/")[0]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* right */}
        <div className="flex shrink-0 items-center justify-end gap-0.5 sm:gap-1">
          <IconButton label="Search products" onClick={() => setSearchOpen(true)}>
            <Search className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.25} />
          </IconButton>

          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlist.length} saved`}
            className="group relative hidden h-10 w-10 place-items-center text-paper transition-colors hover:text-volt sm:grid">
            <Heart className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.25} />
            {wishlist.length > 0 && (
              <span className="meta absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center bg-volt px-1 text-[0.5625rem] leading-none text-ink">
                {pad(wishlist.length)}
              </span>
            )}
          </Link>

          <Link
            to="/account"
            aria-label="Account"
            className="hidden h-10 w-10 place-items-center text-paper transition-colors hover:text-volt lg:grid">
            <User className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.25} />
          </Link>

          <motion.div key={pulse} animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 0.45 }}>
            <IconButton
              label={`Open bag, ${count} items`}
              onClick={() => setCartOpen(true)}
              badge={count}
              anchorRef={registerCartAnchor}>
              <ShoppingBag className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.25} />
            </IconButton>
          </motion.div>

          <IconButton label="Open menu" onClick={() => setMenuOpen(true)} className="lg:hidden">
            <Menu className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.25} />
          </IconButton>
        </div>
      </div>

      <AnimatePresence>{scrolled && <ScrollProgress progress={progress} />}</AnimatePresence>
    </motion.header>
  );
}
