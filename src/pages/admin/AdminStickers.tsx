import { Badge, GlassCard, StickerVisual, Button } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { collections, products } from "../../data/mock";
import { inr } from "../../lib/utils";
import { Plus } from "lucide-react";

const inventory: Record<string, { stock: number; sold: number }> = {
  "starter-pack": { stock: 1240, sold: 3812 },
  "matte-black-pack": { stock: 620, sold: 1204 },
  "transparent-pack": { stock: 480, sold: 861 },
  "sport-pack": { stock: 910, sold: 2500 },
  "luggage-xl-pack": { stock: 155, sold: 988 },
  "family-bundle": { stock: 340, sold: 1420 },
};

export default function AdminStickers() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Stickers"
        title="Collections & inventory"
        sub="Every SKU in the catalog, its stock level and lifetime sales."
        action={<Button><Plus size={15} /> New product</Button>}
      />

      {/* Collections strip */}
      <div className="mb-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {collections.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.04}>
            <GlassCard className="p-4">
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: c.tint }} />
              <p className="mt-2 text-sm font-medium">{c.name}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-mist">{c.tagline}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>

      {/* Product inventory */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => {
          const tint = collections.find((c) => c.slug === p.collection)?.tint ?? "#7C8CFF";
          const inv = inventory[p.slug] ?? { stock: 0, sold: 0 };
          const low = inv.stock < 200;
          return (
            <Reveal key={p.slug} delay={i * 0.05}>
              <GlassCard hover className="h-full">
                <div className="flex items-start gap-4">
                  <StickerVisual seed={p.slug} tint={tint} className="w-16 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{p.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-mist">{p.count} stickers · {inr(p.price)}</p>
                    <div className="mt-2 flex gap-2">
                      {p.badge && <Badge tone="beacon">{p.badge}</Badge>}
                      {low && <Badge tone="alert">Low stock</Badge>}
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-paper/8 pt-4 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <div><p className="text-mist">In stock</p><p className={`mt-0.5 text-base ${low ? "text-alert" : "text-paper"}`}>{inv.stock.toLocaleString()}</p></div>
                  <div><p className="text-mist">Sold</p><p className="mt-0.5 text-base text-paper">{inv.sold.toLocaleString()}</p></div>
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
