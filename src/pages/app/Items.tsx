import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, PlusCircle, Search } from "lucide-react";
import { Badge, Button, EmptyState, GlassCard, StatusPip, StickerVisual } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { items } from "../../data/mock";
import { cn } from "../../lib/utils";

const filters = ["All", "Protected", "Lost mode"] as const;

export default function Items() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");

  const visible = items.filter((it) => {
    const matchesFilter =
      filter === "All" || (filter === "Protected" && it.status === "protected") || (filter === "Lost mode" && it.status === "lost");
    const matchesQuery = it.name.toLowerCase().includes(query.toLowerCase()) || it.stickerId.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Registered items"
        title="Everything you've protected"
        sub="Each sticker links to a secure page. Tap an item to see its QR, scan history and finder settings."
        action={
          <Link to="/app/register">
            <Button><PlusCircle size={16} /> Register sticker</Button>
          </Link>
        }
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-[13px] transition-colors",
                filter === f ? "border-paper/20 bg-ink-2 text-paper" : "border-paper/8 text-mist hover:text-paper"
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items…"
            className="h-10 w-full rounded-full border border-paper/8 bg-ink-1 pl-9 pr-4 text-[13px] text-paper placeholder:text-mist/60 focus:border-signal/50 focus:outline-none"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <GlassCard>
          <EmptyState glyph={<Search size={28} strokeWidth={1.4} />} title="Nothing matches" hint="Try a different filter or search term." />
        </GlassCard>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((it, i) => (
            <motion.div key={it.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Link to={`/app/items/${it.id}`}>
                <GlassCard hover className="group h-full">
                  <div className="flex items-start justify-between">
                    <StickerVisual seed={it.stickerId} className="w-16" />
                    <StatusPip status={it.status} />
                  </div>
                  <p className="mt-4 flex items-center gap-2 text-lg font-medium">
                    <span role="img" aria-hidden>{it.emoji}</span> {it.name}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-mist">{it.stickerId}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-paper/8 pt-3 text-[12px] text-mist">
                    <span>{it.scans} scan{it.scans === 1 ? "" : "s"}{it.lastScan ? ` · ${it.lastScan}` : ""}</span>
                    <ChevronRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
