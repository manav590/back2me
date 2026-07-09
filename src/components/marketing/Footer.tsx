import { Link } from "react-router-dom";
import { Eyebrow, Logo } from "../ui";

const cols = [
  {
    title: "Product",
    links: [
      { label: "How it works", to: "/how-it-works" },
      { label: "Shop", to: "/shop" },
      { label: "FAQ", to: "/faq" },
      { label: "Finder demo", to: "/f/B2M-7F4K-2Q9X" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Dashboard", to: "/app" },
      { label: "Register a sticker", to: "/app/register" },
      { label: "Lost Mode", to: "/app/lost-mode" },
      { label: "Orders", to: "/app/orders" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Admin console", to: "/admin" },
      { label: "Privacy", to: "/faq" },
      { label: "Terms", to: "/faq" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-paper/8">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo className="text-2xl" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
              Premium QR stickers that bring lost belongings home. Private by design. No batteries, no pairing, no app for the finder.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((col) => (
              <div key={col.title}>
                <Eyebrow>{col.title}</Eyebrow>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm text-mist transition-colors hover:text-paper">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-paper/8 pt-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Back2Me. Made for good humans everywhere.</p>
          <p className="font-mono uppercase tracking-[0.14em]">▪ LOST → FOUND → HOME</p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="display -mb-[0.24em] whitespace-nowrap text-center text-[19vw] leading-none text-paper/[0.04]">
          Back2Me
        </p>
      </div>
    </footer>
  );
}
