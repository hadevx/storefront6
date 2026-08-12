import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CartLine, Product } from "../types";
import { cartLineKey, readJSON, writeJSON } from "../lib/utils";
import { getProductById } from "../data/products";

/* -------------------------------------------------------------------------- */
/* State                                                                       */
/* -------------------------------------------------------------------------- */

const KEYS = {
  cart: "nova.cart.v1",
  wishlist: "nova.wishlist.v1",
  recent: "nova.recent.v1",
};

interface State {
  cart: CartLine[];
  wishlist: string[];
  recent: string[];
  hydrated: boolean;
}

type Action =
  | { type: "hydrate"; payload: Partial<State> }
  | { type: "add"; line: CartLine }
  | { type: "quantity"; key: string; quantity: number }
  | { type: "remove"; key: string }
  | { type: "clear" }
  | { type: "wishlist"; id: string }
  | { type: "viewed"; id: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return { ...state, ...action.payload, hydrated: true };

    case "add": {
      const existing = state.cart.find((l) => l.key === action.line.key);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((l) =>
            l.key === action.line.key
              ? { ...l, quantity: Math.min(l.quantity + action.line.quantity, 10) }
              : l,
          ),
        };
      }
      return { ...state, cart: [...state.cart, action.line] };
    }

    case "quantity":
      return {
        ...state,
        cart:
          action.quantity <= 0
            ? state.cart.filter((l) => l.key !== action.key)
            : state.cart.map((l) =>
                l.key === action.key ? { ...l, quantity: Math.min(action.quantity, 10) } : l,
              ),
      };

    case "remove":
      return { ...state, cart: state.cart.filter((l) => l.key !== action.key) };

    case "clear":
      return { ...state, cart: [] };

    case "wishlist":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [action.id, ...state.wishlist],
      };

    case "viewed":
      return {
        ...state,
        recent: [action.id, ...state.recent.filter((id) => id !== action.id)].slice(0, 8),
      };

    default:
      return state;
  }
}

const initialState: State = { cart: [], wishlist: [], recent: [], hydrated: false };

/* -------------------------------------------------------------------------- */
/* Context                                                                     */
/* -------------------------------------------------------------------------- */

export interface Flight {
  id: number;
  src: string;
  from: { x: number; y: number; width: number; height: number };
}

interface StoreValue {
  cart: CartLine[];
  wishlist: string[];
  recent: string[];
  hydrated: boolean;
  count: number;
  subtotal: number;
  /** Adds a line and triggers the add-to-cart flight if an origin is supplied. */
  addToCart: (
    product: Product,
    opts?: { color?: string; variant?: string; quantity?: number; origin?: HTMLElement | null },
  ) => void;
  setQuantity: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  isWished: (id: string) => boolean;
  markViewed: (id: string) => void;

  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;

  flights: Flight[];
  endFlight: (id: number) => void;
  registerCartAnchor: (el: HTMLElement | null) => void;
  /** Where a flying product image should land. Null before the header mounts. */
  getCartAnchorRect: () => DOMRect | null;
  /** Increments each time something lands in the cart — drives the badge pulse. */
  pulse: number;
  toast: string | null;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [pulse, setPulse] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const cartAnchor = useRef<HTMLElement | null>(null);
  const flightId = useRef(0);
  const toastTimer = useRef<number | undefined>(undefined);

  // Hydrate once on mount so SSR/first paint never depends on localStorage.
  useEffect(() => {
    dispatch({
      type: "hydrate",
      payload: {
        cart: readJSON<CartLine[]>(KEYS.cart, []),
        wishlist: readJSON<string[]>(KEYS.wishlist, []),
        recent: readJSON<string[]>(KEYS.recent, []),
      },
    });
  }, []);

  useEffect(() => {
    if (state.hydrated) writeJSON(KEYS.cart, state.cart);
  }, [state.cart, state.hydrated]);
  useEffect(() => {
    if (state.hydrated) writeJSON(KEYS.wishlist, state.wishlist);
  }, [state.wishlist, state.hydrated]);
  useEffect(() => {
    if (state.hydrated) writeJSON(KEYS.recent, state.recent);
  }, [state.recent, state.hydrated]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const announce = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const addToCart = useCallback<StoreValue["addToCart"]>(
    (product, opts = {}) => {
      const colorName = opts.color ?? product.colors[0]?.name ?? "Default";
      const variantLabel = opts.variant ?? product.variants[0]?.label ?? "Standard";
      const delta = product.variants.find((v) => v.label === variantLabel)?.priceDelta ?? 0;

      dispatch({
        type: "add",
        line: {
          key: cartLineKey(product.id, colorName, variantLabel),
          productId: product.id,
          color: colorName,
          variant: variantLabel,
          quantity: opts.quantity ?? 1,
          unitPrice: product.price + delta,
        },
      });

      // Visual receipt: the image physically travels to the cart button.
      const origin = opts.origin;
      if (origin && cartAnchor.current) {
        const rect = origin.getBoundingClientRect();
        const id = ++flightId.current;
        setFlights((f) => [
          ...f,
          {
            id,
            src: product.images[0],
            from: { x: rect.left, y: rect.top, width: rect.width, height: rect.height },
          },
        ]);
      }

      setPulse((p) => p + 1);
      announce(`${product.name} added to bag`);
    },
    [announce],
  );

  const endFlight = useCallback((id: number) => {
    setFlights((f) => f.filter((x) => x.id !== id));
  }, []);

  const registerCartAnchor = useCallback((el: HTMLElement | null) => {
    cartAnchor.current = el;
  }, []);

  const getCartAnchorRect = useCallback(
    () => cartAnchor.current?.getBoundingClientRect() ?? null,
    [],
  );

  const wishlist = state.wishlist;
  const toggleWishlist = useCallback(
    (id: string) => {
      const wasWished = wishlist.includes(id);
      dispatch({ type: "wishlist", id });
      const product = getProductById(id);
      if (product) {
        announce(`${product.name} ${wasWished ? "removed from" : "saved to"} wishlist`);
      }
    },
    [announce, wishlist],
  );

  // Stable identities: these end up in effect dependency arrays on consumer
  // pages, so recreating them each render would loop.
  const setQuantity = useCallback(
    (key: string, quantity: number) => dispatch({ type: "quantity", key, quantity }),
    [],
  );
  const removeLine = useCallback((key: string) => dispatch({ type: "remove", key }), []);
  const clearCart = useCallback(() => dispatch({ type: "clear" }), []);
  const markViewed = useCallback((id: string) => dispatch({ type: "viewed", id }), []);

  const value = useMemo<StoreValue>(() => {
    const count = state.cart.reduce((n, l) => n + l.quantity, 0);
    const subtotal = state.cart.reduce((n, l) => n + l.quantity * l.unitPrice, 0);
    return {
      cart: state.cart,
      wishlist: state.wishlist,
      recent: state.recent,
      hydrated: state.hydrated,
      count,
      subtotal,
      addToCart,
      setQuantity,
      removeLine,
      clearCart,
      toggleWishlist,
      isWished: (id) => state.wishlist.includes(id),
      markViewed,
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
      menuOpen,
      setMenuOpen,
      flights,
      endFlight,
      registerCartAnchor,
      getCartAnchorRect,
      pulse,
      toast,
    };
  }, [
    state,
    addToCart,
    setQuantity,
    removeLine,
    clearCart,
    markViewed,
    toggleWishlist,
    cartOpen,
    searchOpen,
    menuOpen,
    flights,
    endFlight,
    registerCartAnchor,
    getCartAnchorRect,
    pulse,
    toast,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

/** Cart lines joined with their product records, dropping anything stale. */
export function useCartDetail() {
  const { cart } = useStore();
  return useMemo(
    () =>
      cart
        .map((line) => ({ line, product: getProductById(line.productId) }))
        .filter((x): x is { line: CartLine; product: Product } => Boolean(x.product)),
    [cart],
  );
}
