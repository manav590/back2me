import { lazy, Suspense, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Minus, Plus, RotateCw, Truck } from "lucide-react";
import { Badge, Button, Eyebrow, GlassCard, StickerVisual } from "../../components/ui";
import { Reveal } from "../../components/motion";
import { collections, products } from "../../data/mock";
import { cn, inr } from "../../lib/utils";
import { useCart } from "../../store/cart";

const ProductOrbit = lazy(() => import("../../components/three/ProductOrbit"));

function Accordion({ items }: { items: Array<{ t: string; c: string }> }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-paper/8 rounded-2xl border border-paper/8">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.t}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <span className="text-sm font-medium">{item.t}</span>
              <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className={isOpen ? "text-beacon" : "text-mist"}>
                <Plus size={16} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-[13px] leading-relaxed text-mist">{item.c}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.slug === slug) ?? products[0];
  const collection = collections.find((c) => c.slug === product.collection);
  const tint = collection?.tint ?? "#7C8CFF";
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  const addToCart = () => {
    add(product.slug, qty);
    setOpen(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const buyNow = () => {
    add(product.slug, qty);
    setOpen(false);
    navigate("/checkout");
  };

  const accordion = [
    { t: "Materials & durability", c: `${product.material}. Rated for 5+ years outdoors; the code survives 30% surface damage thanks to level-H error correction.` },
    { t: "What's in the pack", c: `${product.count} stickers (${product.sizes.join(", ")}), an alignment card for clean application, and a registration guide. Every code is unique and pre-linked to nothing — it becomes yours at registration.` },
    { t: "Shipping & returns", c: "Free shipping across India, 3–5 working days. 30-day no-questions returns on unregistered packs." },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32">
      <Reveal>
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-paper">
          <ArrowLeft size={15} /> All packs
        </Link>
      </Reveal>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        {/* 3D view */}
        <Reveal className="relative">
          <div className="glass relative h-[380px] overflow-hidden sm:h-[480px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.14] blur-[90px]"
              style={{ background: `radial-gradient(circle, ${tint}, transparent 70%)` }}
            />
            <Suspense fallback={<div className="skeleton-qr absolute inset-6" />}>
              <ProductOrbit seed={product.slug} tint={tint} className="h-full w-full" />
            </Suspense>
            <p className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mist">
              <RotateCw size={12} /> Drag to rotate
            </p>
          </div>
          <div className="mt-4 flex gap-3">
            {[product.slug, `${product.slug}-alt`, `${product.slug}-b`].map((s) => (
              <div key={s} className="glass w-20 p-2">
                <StickerVisual seed={s} tint={tint} className="w-full" />
              </div>
            ))}
          </div>
        </Reveal>

        {/* Details */}
        <div>
          <Reveal>
            <div className="flex items-center gap-2">
              <Badge tone="mist">{collection?.name}</Badge>
              {product.badge && <Badge tone="beacon">{product.badge}</Badge>}
            </div>
            <h1 className="display mt-4 text-4xl sm:text-5xl">{product.name}</h1>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist">{collection?.tagline}</p>
            <p className="mt-5 flex items-baseline gap-3">
              <span className="display text-3xl">{inr(product.price)}</span>
              {product.compareAt && <span className="text-sm text-mist line-through">{inr(product.compareAt)}</span>}
              <span className="text-[12px] text-mist">· {inr(Math.round(product.price / product.count))} per protected item</span>
            </p>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mist">{product.description}</p>
          </Reveal>

          {/* Size guide */}
          <Reveal delay={0.1} className="mt-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist">In this pack</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {product.sizes.map((s) => (
                <div key={s} className="rounded-xl border border-paper/8 bg-ink-1/60 px-3 py-2.5 text-center font-mono text-[12px] text-paper">
                  {s}
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.fits.map((f) => (
                <span key={f} className="rounded-full border border-paper/8 px-3 py-1 text-[12px] text-mist">
                  {f}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Quantity + CTAs */}
          <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 rounded-full border border-paper/10 px-2 py-1.5">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="rounded-full p-1.5 text-mist hover:text-paper">
                <Minus size={15} />
              </button>
              <span className="w-5 text-center font-mono text-sm">{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="rounded-full p-1.5 text-mist hover:text-paper">
                <Plus size={15} />
              </button>
            </div>
            <Button variant="secondary" size="lg" onClick={addToCart} className={cn("min-w-[150px]", added && "border-verify/40 text-verify")}>
              {added ? (<><Check size={16} /> Added</>) : "Add to Cart"}
            </Button>
            <Button size="lg" onClick={buyNow} className="min-w-[130px]">
              Buy Now
            </Button>
          </Reveal>

          <Reveal delay={0.2} className="mt-4 flex items-center gap-2 text-mist">
            <Truck size={14} strokeWidth={1.6} />
            <p className="text-[12px]">Free shipping · arrives in 3–5 days · lifetime scans included</p>
          </Reveal>

          <Reveal delay={0.25} className="mt-8">
            <Accordion items={accordion} />
          </Reveal>
        </div>
      </div>

      {/* Related */}
      <section className="mt-28">
        <Reveal>
          <Eyebrow>Pairs well with</Eyebrow>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {related.map((p, i) => {
            const t = collections.find((c) => c.slug === p.collection)?.tint ?? "#7C8CFF";
            return (
              <Reveal key={p.slug} delay={i * 0.06}>
                <Link to={`/shop/product/${p.slug}`}>
                  <GlassCard hover className="flex items-center gap-4 p-4">
                    <StickerVisual seed={p.slug} tint={t} className="w-16 shrink-0" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{p.name}</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-mist">{p.count} stickers</p>
                      <p className="mt-1 text-sm">{inr(p.price)}</p>
                    </div>
                  </GlassCard>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
