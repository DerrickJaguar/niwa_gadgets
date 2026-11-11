import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import { CartProvider } from "./store/cart";
import { WishlistProvider } from "./store/wishlist";
import { ToastProvider } from "./store/toast";

/**
 * Home, Shop and the product page are the browse path, so they ship in the
 * main bundle. Everything past "add to cart" — plus the content pages — loads
 * on demand to keep the first paint light on mobile data.
 */
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderConfirmation = lazy(() => import("./pages/OrderConfirmation"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Services = lazy(() => import("./pages/Services"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading">
      <span className="h-7 w-7 animate-spin rounded-full border-2 border-neutral-200 border-t-brand-red" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ToastProvider>
          <WishlistProvider>
            <CartProvider>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="shop" element={<Shop />} />
                  <Route path="product/:id" element={<ProductDetail />} />
                  <Route
                    path="cart"
                    element={
                      <Suspense fallback={<RouteFallback />}>
                        <Cart />
                      </Suspense>
                    }
                  />
                  <Route
                    path="checkout"
                    element={
                      <Suspense fallback={<RouteFallback />}>
                        <Checkout />
                      </Suspense>
                    }
                  />
                  <Route
                    path="order/:reference"
                    element={
                      <Suspense fallback={<RouteFallback />}>
                        <OrderConfirmation />
                      </Suspense>
                    }
                  />
                  <Route
                    path="saved"
                    element={
                      <Suspense fallback={<RouteFallback />}>
                        <Wishlist />
                      </Suspense>
                    }
                  />
                  <Route
                    path="services"
                    element={
                      <Suspense fallback={<RouteFallback />}>
                        <Services />
                      </Suspense>
                    }
                  />
                  <Route
                    path="about"
                    element={
                      <Suspense fallback={<RouteFallback />}>
                        <About />
                      </Suspense>
                    }
                  />
                  <Route
                    path="contact"
                    element={
                      <Suspense fallback={<RouteFallback />}>
                        <Contact />
                      </Suspense>
                    }
                  />
                  <Route
                    path="*"
                    element={
                      <Suspense fallback={<RouteFallback />}>
                        <NotFound />
                      </Suspense>
                    }
                  />
                </Route>
              </Routes>
            </CartProvider>
          </WishlistProvider>
        </ToastProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
