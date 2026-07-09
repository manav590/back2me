import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Logo, Button } from "../ui";
import { useCart } from "../../store/cart";
import { cn } from "../../lib/utils";

const links = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/shop", label: "Shop" },
  { to: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lines = useCart((s) => s.lines);
  const setCartOpen = useCart((s) => s.setOpen);
  const count = lines.reduce((n, l) => n + l.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        layout
        className={cn(
          "flex w-full max-w-6xl items-center justify-between gap-4 rounded-full px-5 py-2.5 transition-all duration-500",
          scrolled ? "glass-strong max-w-4xl" : "bg-transparent border border-transparent"
        )}
      >
        <Link to="/" aria-label="Back2Me home" className="shrink-0">
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm transition-colors",
                  isActive ? "text-paper bg-ink-2/80" : "text-mist hover:text-paper"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCartOpen(true)}
            className="relative rounded-full p-2.5 text-mist transition-colors hover:text-paper"
            aria-label={`Open cart, ${count} items`}
          >
            <ShoppingBag size={19} strokeWidth={1.6} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-beacon px-1 font-mono text-[10px] font-medium text-ink-0">
                {count}
              </span>
            )}
          </button>
          <Link to="/app" className="hidden md:block">
            <Button variant="secondary" size="sm">Dashboard</Button>
          </Link>
          <Link to="/shop" className="hidden md:block">
            <Button size="sm">Get Back2Me</Button>
          </Link>
          <button
            className="rounded-full p-2 text-mist hover:text-paper md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-strong absolute left-4 right-4 top-[72px] flex flex-col gap-1 p-3 md:hidden"
          >
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-paper hover:bg-ink-2"
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-2 flex gap-2 border-t border-paper/8 pt-3">
              <Link to="/app" className="flex-1" onClick={() => setOpen(false)}>
                <Button variant="secondary" size="sm" className="w-full">Dashboard</Button>
              </Link>
              <Link to="/shop" className="flex-1" onClick={() => setOpen(false)}>
                <Button size="sm" className="w-full">Get Back2Me</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
