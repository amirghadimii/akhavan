import { Suspense, lazy, useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Legal from "./components/Legal";
import ScrollProgress from "./components/ScrollProgress";
import { CartProvider } from "./store/cart";
import HomePage from "./pages/HomePage";

const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, search]);
  return null;
}

function PageFallback() {
  return <div className="min-h-[60vh]" aria-busy="true" />;
}

function Chrome() {
  const { pathname } = useLocation();
  const showLegal = pathname === "/" || pathname === "/about";
  return (
    <div id="wrap" className="min-h-screen bg-white font-sans text-black selection:bg-electric selection:text-white">
      <ScrollProgress />
      <ScrollToTop />
      <Header />
      <main id="content" role="main">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/offers" element={<CategoryPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {showLegal && <Legal />}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <CartProvider>
        <Chrome />
      </CartProvider>
    </HashRouter>
  );
}
