import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge, Button, Eyebrow, GlassCard, StickerVisual } from "../../components/ui";
import { Reveal, SplitReveal } from "../../components/motion";
import { collections, products } from "../../data/mock";
import { cn, inr } from "../../lib/utils";
import { useCart } from "../../store/cart";

export default function Shop() {
  const [filter, setFilter] = useState<string>("all");
  const add = useCart((s) => s.add);

  const visible = useMemo(
    () => (filter === "all" ? products : products.filter((p) => p.collection === filter)),
    [filter]
  );
  const activeCollection = collections.find((c) => c.slug === filter);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-36">
      <div className="max-w-2xl">
        <Reveal>
          <Eyebrow>Shop</Eyebrow>
        </Reveal>
        <h1 className="display mt-4 text-5xl sm:text-6xl">
          <SplitReveal lines={["Armor for", "everything you carry."]} />
        </h1>
        <Reveal delay={0.25}>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-mist">
            Every pack ships activated-ready: peel, stick, register. Free shipping, lifetime scans, no subscription
            required to be found.
          </p>
        </Reveal>
      </div>

      {/* Collection filter */}
      <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "rounded-full border px-4 py-2 text-[13px] transition-colors",
            filter === "all" ? "border-paper/20 bg-ink-2 text-paper" : "border-paper/8 text-mist hover:text-paper"
          )}
        >
          All packs
        </button>
        {collections.map((c) => (
          <button
            key={c.slug}
            onClick={() => setFilter(c.slug)}
            className={cn(
              "flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition-colors",
              filter === c.slug ? "border-paper/20 bg-ink-2 text-paper" : "border-paper/8 text-mist hover:text-paper"
            )}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: c.tint }} />
            {c.name}
          </button>
        ))}
      </Reveal>

      {activeCollection && (
        <motion.p
          key={activeCollection.slug}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-mist"
        >
          ▪ {activeCollection.tagline}
        </motion.p>
      )}

      {/* Grid */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => {
          const tint = collections.find((c) => c.slug === p.collection)?.tint ?? "#7C8CFF";
          return (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassCard hover className="group flex h-full flex-col p-6">
                <Link to={`/shop/product/${p.slug}`} className="block">
                  <div className="relative">
                    <div className="flex items-start justify-between">
                      <Badge tone="mist">{collections.find((c) => c.slug === p.collection)?.name}</Badge>
                      {p.badge && <Badge tone="beacon">{p.badge}</Badge>}
                    </div>
                    <div className="py-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-1">
                      <StickerVisual seed={p.slug} tint={tint} className="mx-auto w-40" label="Scan to return" />
                    </div>
                  </div>
                  <p className="text-lg font-medium">{p.name}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-mist">
                    {p.count} stickers · {p.sizes.join(" · ")}
                  </p>
                  <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-mist">{p.description}</p>
                </Link>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <p className="font-medium">
                    {inr(p.price)}
                    {p.compareAt && <span className="ml-2 text-xs text-mist line-through">{inr(p.compareAt)}</span>}
                  </p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" onClick={() => add(p.slug)}>
                      Add
                    </Button>
                    <Link to={`/shop/product/${p.slug}`}>
                      <Button size="sm" variant="ghost" aria-label={`View ${p.name}`}>
                        <ArrowRight size={15} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Value strip */}
      <Reveal className="mt-16">
        <GlassCard className="grid gap-6 p-8 text-center sm:grid-cols-3 sm:p-10">
          {[
            { t: "Free shipping", s: "Everywhere in India, 3–5 days" },
            { t: "Lifetime scans", s: "No subscription needed to be found" },
            { t: "30-day promise", s: "Didn't stick with you? Full refund" },
          ].map((v) => (
            <div key={v.t}>
              <p className="font-medium">{v.t}</p>
              <p className="mt-1 text-[13px] text-mist">{v.s}</p>
            </div>
          ))}
        </GlassCard>
      </Reveal>
    </div>
  );
}
