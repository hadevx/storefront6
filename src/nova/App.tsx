import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { StoreProvider } from "./store/store";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { Cursor } from "./components/chrome/Cursor";
import { Header } from "./components/chrome/Header";
import { Footer } from "./components/chrome/Footer";
import { MobileMenu } from "./components/chrome/MobileMenu";
import { SearchOverlay } from "./components/chrome/SearchOverlay";
import { CartDrawer } from "./components/chrome/CartDrawer";
import { FlightLayer, Toast } from "./components/chrome/Feedback";
import { PageShell, RouteSweep } from "./components/chrome/PageTransition";
import { Home } from "./pages/Home";

// Everything past the homepage is split out — the first paint only pays for the
// route it actually renders.
const Shop = lazy(() => import("./pages/Shop").then((m) => ({ default: m.Shop })));
const ProductDetail = lazy(() =>
  import("./pages/ProductDetail").then((m) => ({ default: m.ProductDetail })),
);
const Categories = lazy(() =>
  import("./pages/Categories").then((m) => ({ default: m.Categories })),
);
const Collections = lazy(() =>
  import("./pages/Collections").then((m) => ({ default: m.Collections })),
);
const Wishlist = lazy(() => import("./pages/Wishlist").then((m) => ({ default: m.Wishlist })));
const Checkout = lazy(() => import("./pages/Checkout").then((m) => ({ default: m.Checkout })));
const Account = lazy(() => import("./pages/Account").then((m) => ({ default: m.Account })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-live="polite">
      <span className="label animate-blink text-[color:var(--nova-muted)]">Loading</span>
    </div>
  );
}

function Routing() {
  const location = useLocation();

  // Fresh page, fresh scroll position.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Suspense key={location.pathname} fallback={<RouteFallback />}>
        <PageShell id={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:category" element={<Shop />} />
            <Route path="/new" element={<Shop mode="new" />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/account" element={<Account />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageShell>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  useSmoothScroll();

  return (
    // reducedMotion="user" hands the OS setting to every motion component, so
    // the CSS guard in styles.css isn't the only thing honouring it.
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <div className="grain relative min-h-screen bg-ink text-paper">
          <Cursor />
          <RouteSweep />
          <Header />
          <MobileMenu />
          <SearchOverlay />
          <CartDrawer />
          <FlightLayer />
          <Toast />

          <main id="main" className="relative">
            <Routing />
          </main>

          <Footer />
        </div>
      </StoreProvider>
    </MotionConfig>
  );
}
