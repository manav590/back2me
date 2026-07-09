# Back2Me

Premium QR stickers that bring lost belongings home.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Stack

React 18 · Vite 5 · TypeScript (strict) · Tailwind CSS v4 · Framer Motion · GSAP + ScrollTrigger · Lenis · React Three Fiber + drei · Zustand · Recharts · Lucide

## Build phases

- [x] **Phase 1 — Foundation** · design tokens, typography, glass/glow system, UI primitives, motion primitives (Reveal, SplitReveal, CountUp), Lenis smooth-scroll provider, procedural QR renderer, R3F floating sticker scene, cart store + drawer, navbar, footer, all four layout shells (Marketing / Finder / App / Admin), full router skeleton (30+ routes), 404
- [x] **Phase 2 — Story homepage** · hero, 6-scene scroll narrative with the Return Path (GSAP-scrubbed SVG), scan/notification/relay-chat phone mocks, product pivot, how-it-works, features, tracker comparison + stats, shop preview, testimonials marquee, FAQ, CTA — plus full How It Works and FAQ pages
- [x] **Phase 3 — Finder portal** · zero-chrome mobile-first page: item header with sticker, reward banner (Lost Mode items), one-tap Notify with pixel confetti, anonymous relay chat with typing indicator + quick replies, location consent sheet (one snapshot, explicit opt-in), demo-scan badge for unknown codes
- [x] **Phase 4 — Shop** · filterable product grid (5 collections), product detail with lazy R3F drag-to-rotate pack orbit + size guide + accordions, Add to Cart / Buy Now, cart drawer, one-page guest checkout with summary rail, order success with account-activation CTA
- [x] **Phase 5 — User dashboard** · Overview (stats, activity, quick actions, lost-mode banner), Items (filter + search grid), Item detail (QR, lost-mode toggle, reward slider, finder-preview, per-item scan timeline), 3-step Register wizard, Lost Mode center, Scan history (timeline + pinned map), anonymous Messages inbox + live relay thread, Orders with status steppers, Profile, Settings (notifications / privacy / security)
- [x] **Phase 6 — Admin** · overview (KPIs, scans/returns area chart, funnel donut, recent orders), Users table + detail drawer, Orders pipeline with clickable stage filters and advance-status actions, Stickers inventory with low-stock flags, QR batch generator + assignment bars + CSV export + kill-switch, Analytics (line + bar charts), Reports (exports, abuse queue, system log)
- [x] **Phase 7 — Polish** · vendor chunk splitting (react / motion / charts / three all separate), lazy admin routes with pixel-shimmer fallbacks, sign-in page (email + code), dynamic-class safelist, reduced-motion honored globally, all 28 routes smoke-tested

## Structure

```
src/
├── main.tsx / App.tsx          entry + router (all shells wired)
├── styles/globals.css          tokens, glass, glows, utilities
├── lib/utils.ts                cn(), currency
├── data/mock.ts                products, items, scans, threads, orders, admin data
├── store/cart.ts               Zustand cart + drawer state
├── components/
│   ├── ui.tsx                  Button, GlassCard, Badge, StatusPip, Eyebrow,
│   │                           Input, Toggle, Stat, EmptyState, QRPattern,
│   │                           StickerVisual, Logo
│   ├── motion.tsx              SmoothScrollProvider, Reveal, SplitReveal, CountUp
│   ├── three/StickerScene.tsx  R3F floating sticker, procedural QR texture (lazy chunk)
│   └── marketing/              Navbar, Footer, CartDrawer
├── layouts/                    MarketingLayout, AppLayout, AdminLayout
├── pages/
│   ├── marketing/              Home (story), HowItWorks, FAQPage
│   ├── finder/FinderPage.tsx   the post-scan portal
│   ├── auth/Login.tsx          email + one-time code
│   ├── shop/                   Shop, ProductPage, Checkout, CheckoutSuccess
│   ├── app/                    Overview, Items, ItemDetail, Register, LostMode,
│   │                           Scans, Messages, Orders, ProfileSettings
│   └── admin/                  AdminDashboard, AdminUsers, AdminOrders,
│                               AdminStickers, AdminQR, AdminAnalyticsReports
└── components/app,/admin       PageHeader and dashboard shells
```

## Design tokens

| Token | Hex | Meaning |
|---|---|---|
| ink-0/1/2/3 | #08090C → #1F2530 | surfaces |
| paper / mist | #F2F3F5 / #8B94A7 | text |
| signal | #7C8CFF | the "scan" color — lost half of every journey |
| beacon | #FFB25E | the "reunion" color — CTAs at emotional peaks |
| verify / alert | #4ADE9E / #FF6B6B | functional states |

Type: Cabinet Grotesk (display) · General Sans (body) · JetBrains Mono (labels, IDs, timestamps).
