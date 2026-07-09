import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "../components/marketing/Navbar";
import Footer from "../components/marketing/Footer";
import CartDrawer from "../components/marketing/CartDrawer";
import { SmoothScrollProvider } from "../components/motion";
import { useEffect } from "react";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function MarketingLayout() {
  const location = useLocation();
  return (
    <SmoothScrollProvider>
      <ScrollToTop />
      <div className="relative min-h-screen bg-ink-0">
        <Navbar />
        <CartDrawer />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
            <Footer />
          </motion.main>
        </AnimatePresence>
      </div>
    </SmoothScrollProvider>
  );
}
