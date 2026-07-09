import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bell,
  Box,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Package,
  PlusCircle,
  Search,
  Settings,
  ShieldAlert,
  User,
  X,
} from "lucide-react";
import { Logo, Badge } from "../components/ui";
import { cn } from "../lib/utils";
import { threads } from "../data/mock";

const nav = [
  { to: "/app", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/app/items", label: "Registered items", icon: Box },
  { to: "/app/register", label: "Register sticker", icon: PlusCircle },
  { to: "/app/lost-mode", label: "Lost Mode", icon: ShieldAlert },
  { to: "/app/scans", label: "Scan history", icon: History },
  { to: "/app/messages", label: "Messages", icon: MessageCircle, badge: threads.filter((t) => t.unread).length },
  { to: "/app/orders", label: "Orders", icon: Package },
];

const secondary = [
  { to: "/app/profile", label: "Profile", icon: User },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

function SidebarLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <nav className="flex-1 space-y-1 px-3">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                isActive ? "bg-ink-2 text-paper" : "text-mist hover:bg-ink-2/60 hover:text-paper"
              )
            }
          >
            <item.icon size={17} strokeWidth={1.6} />
            <span className="flex-1">{item.label}</span>
            {item.badge ? (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-signal px-1.5 font-mono text-[10px] font-medium text-ink-0">
                {item.badge}
              </span>
            ) : null}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-1 border-t border-paper/8 px-3 pt-3">
        {secondary.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                isActive ? "bg-ink-2 text-paper" : "text-mist hover:bg-ink-2/60 hover:text-paper"
              )
            }
          >
            <item.icon size={17} strokeWidth={1.6} />
            {item.label}
          </NavLink>
        ))}
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-mist transition-colors hover:bg-ink-2/60 hover:text-paper"
        >
          <LogOut size={17} strokeWidth={1.6} />
          Back to site
        </Link>
      </div>
    </>
  );
}

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-ink-0">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 flex-col border-r border-paper/8 bg-ink-1/60 py-5 lg:flex">
        <Link to="/" className="mb-6 px-6">
          <Logo />
        </Link>
        <SidebarLinks />
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink-0/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            className="absolute bottom-0 left-0 top-0 flex w-64 flex-col border-r border-paper/8 bg-ink-1 py-5"
          >
            <div className="mb-6 flex items-center justify-between px-5">
              <Logo />
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-1 text-mist">
                <X size={20} />
              </button>
            </div>
            <SidebarLinks onNavigate={() => setMobileOpen(false)} />
          </motion.aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-paper/8 bg-ink-0/80 px-4 py-3 backdrop-blur-xl sm:px-6">
          <button className="p-1.5 text-mist lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <div className="relative hidden max-w-sm flex-1 sm:block">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist" />
            <input
              placeholder="Search items, scans, messages…"
              className="h-9 w-full rounded-full border border-paper/8 bg-ink-1 pl-9 pr-4 text-[13px] text-paper placeholder:text-mist/60 focus:border-signal/50 focus:outline-none"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Badge tone="verify">All systems live</Badge>
            <button className="relative rounded-full p-2 text-mist hover:text-paper" aria-label="Notifications">
              <Bell size={18} strokeWidth={1.6} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-beacon" />
            </button>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-signal/20 font-mono text-xs font-medium text-signal">
              AD
            </div>
          </div>
        </header>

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
