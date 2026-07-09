import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BarChart3,
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  QrCode,
  Sticker,
  Users,
} from "lucide-react";
import { Logo, Badge } from "../components/ui";
import { cn } from "../lib/utils";

const nav = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/orders", label: "Orders", icon: Package },
  { to: "/admin/stickers", label: "Stickers", icon: Sticker },
  { to: "/admin/qr", label: "QR management", icon: QrCode },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/reports", label: "Reports", icon: FileText },
];

export default function AdminLayout() {
  const location = useLocation();
  const crumb = nav.find((n) => (n.end ? location.pathname === n.to : location.pathname.startsWith(n.to)))?.label ?? "Overview";

  return (
    <div className="flex min-h-screen bg-ink-0">
      <aside className="sticky top-0 hidden h-screen w-56 flex-col border-r border-paper/8 bg-ink-1/60 py-5 md:flex">
        <Link to="/" className="mb-2 px-5">
          <Logo />
        </Link>
        <div className="mb-5 px-5">
          <Badge tone="alert">Admin console</Badge>
        </div>
        <nav className="flex-1 space-y-0.5 px-3">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-colors",
                  isActive ? "bg-ink-2 text-paper" : "text-mist hover:bg-ink-2/60 hover:text-paper"
                )
              }
            >
              <item.icon size={16} strokeWidth={1.6} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-paper/8 px-3 pt-3">
          <Link to="/app" className="flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] text-mist hover:bg-ink-2/60 hover:text-paper">
            <LogOut size={16} strokeWidth={1.6} />
            Exit to app
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-paper/8 bg-ink-0/80 px-4 py-3 backdrop-blur-xl sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
            Admin <span className="text-paper/40">/</span> <span className="text-paper">{crumb}</span>
          </p>
          <div className="flex items-center gap-3 md:hidden">
            <Link to="/admin" className="text-[13px] text-mist">Menu</Link>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <Badge tone="mist">prod · v1.0</Badge>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-alert/20 font-mono text-xs font-medium text-alert">
              SU
            </div>
          </div>
        </header>

        {/* Mobile nav strip */}
        <div className="flex gap-1 overflow-x-auto border-b border-paper/8 px-3 py-2 md:hidden">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "whitespace-nowrap rounded-full px-3 py-1.5 text-xs",
                  isActive ? "bg-ink-2 text-paper" : "text-mist"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 px-4 py-6 sm:px-6 lg:px-8"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
}
