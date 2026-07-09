import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MarketingLayout from "./layouts/MarketingLayout";
import AppLayout from "./layouts/AppLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/marketing/Home";
import HowItWorks from "./pages/marketing/HowItWorks";
import FAQPage from "./pages/marketing/FAQPage";
import FinderPage from "./pages/finder/FinderPage";
import Login from "./pages/auth/Login";

import Shop from "./pages/shop/Shop";
import ProductPage from "./pages/shop/ProductPage";
import Checkout from "./pages/shop/Checkout";
import CheckoutSuccess from "./pages/shop/CheckoutSuccess";

import Overview from "./pages/app/Overview";
import Items from "./pages/app/Items";
import ItemDetail from "./pages/app/ItemDetail";
import Register from "./pages/app/Register";
import LostMode from "./pages/app/LostMode";
import Scans from "./pages/app/Scans";
import Messages from "./pages/app/Messages";
import Orders from "./pages/app/Orders";
import { Profile, Settings } from "./pages/app/ProfileSettings";

/* Admin pages are lazy — keeps Recharts out of the main bundle */
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminUsers = lazy(() => import("./pages/admin/AdminUsers"));
const AdminOrders = lazy(() => import("./pages/admin/AdminOrders"));
const AdminStickers = lazy(() => import("./pages/admin/AdminStickers"));
const AdminQR = lazy(() => import("./pages/admin/AdminQR"));
const AdminAnalytics = lazy(() =>
  import("./pages/admin/AdminAnalyticsReports").then((m) => ({ default: m.AdminAnalytics }))
);
const AdminReports = lazy(() =>
  import("./pages/admin/AdminAnalyticsReports").then((m) => ({ default: m.AdminReports }))
);

function AdminFallback() {
  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div className="skeleton-qr h-24" />
      <div className="skeleton-qr h-64" />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* ------------------------- Marketing ------------------------ */}
      <Route element={<MarketingLayout />}>
        <Route index element={<Home />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/product/:slug" element={<ProductPage />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="checkout/success" element={<CheckoutSuccess />} />
        <Route path="auth/login" element={<Login />} />
      </Route>

      {/* ------------------------ Finder portal --------------------- */}
      <Route path="/f/:stickerId" element={<FinderPage />} />

      {/* ------------------------ User dashboard -------------------- */}
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Overview />} />
        <Route path="items" element={<Items />} />
        <Route path="items/:id" element={<ItemDetail />} />
        <Route path="register" element={<Register />} />
        <Route path="lost-mode" element={<LostMode />} />
        <Route path="scans" element={<Scans />} />
        <Route path="messages" element={<Messages />} />
        <Route path="messages/:threadId" element={<Messages />} />
        <Route path="orders" element={<Orders />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* -------------------------- Admin --------------------------- */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Suspense fallback={<AdminFallback />}><AdminDashboard /></Suspense>} />
        <Route path="users" element={<Suspense fallback={<AdminFallback />}><AdminUsers /></Suspense>} />
        <Route path="orders" element={<Suspense fallback={<AdminFallback />}><AdminOrders /></Suspense>} />
        <Route path="stickers" element={<Suspense fallback={<AdminFallback />}><AdminStickers /></Suspense>} />
        <Route path="qr" element={<Suspense fallback={<AdminFallback />}><AdminQR /></Suspense>} />
        <Route path="analytics" element={<Suspense fallback={<AdminFallback />}><AdminAnalytics /></Suspense>} />
        <Route path="reports" element={<Suspense fallback={<AdminFallback />}><AdminReports /></Suspense>} />
      </Route>

      {/* ---------------------------- 404 ---------------------------- */}
      <Route
        path="*"
        element={
          <div className="flex min-h-screen items-center justify-center bg-ink-0 px-6 text-center">
            <div>
              <p className="eyebrow justify-center">Error 404</p>
              <h1 className="display mt-3 text-5xl">This page got lost.</h1>
              <p className="mt-3 text-sm text-mist">
                Ironic, we know. <a href="/" className="text-signal hover:underline">Take it back home →</a>
              </p>
            </div>
          </div>
        }
      />
    </Routes>
  );
}
