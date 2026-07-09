import { useState } from "react";
import { Bell, MapPin, MessageCircle, ScanLine } from "lucide-react";
import { Badge, GlassCard, QRPattern } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { items, scans } from "../../data/mock";
import { cn } from "../../lib/utils";

const actionMeta = {
  viewed: { icon: ScanLine, tone: "mist" as const, label: "Viewed" },
  notified: { icon: Bell, tone: "beacon" as const, label: "Notified" },
  messaged: { icon: MessageCircle, tone: "signal" as const, label: "Messaged" },
  location: { icon: MapPin, tone: "verify" as const, label: "Location" },
};

export default function Scans() {
  const [filter, setFilter] = useState<string>("all");
  const visible = filter === "all" ? scans : scans.filter((s) => s.itemId === filter);

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader eyebrow="Scan history" title="Every time someone reached out" sub="A scan means someone found your thing and wanted to help. Times and areas are approximate to protect the finder." />

      <div className="mb-6 flex flex-wrap gap-2">
        <button onClick={() => setFilter("all")} className={cn("rounded-full border px-4 py-1.5 text-[13px]", filter === "all" ? "border-paper/20 bg-ink-2 text-paper" : "border-paper/8 text-mist hover:text-paper")}>All items</button>
        {items.filter((i) => scans.some((s) => s.itemId === i.id)).map((i) => (
          <button key={i.id} onClick={() => setFilter(i.id)} className={cn("rounded-full border px-4 py-1.5 text-[13px]", filter === i.id ? "border-paper/20 bg-ink-2 text-paper" : "border-paper/8 text-mist hover:text-paper")}>
            {i.emoji} {i.name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        {/* Timeline */}
        <Reveal>
          <GlassCard>
            <ul className="space-y-5">
              {visible.map((s, i) => {
                const meta = actionMeta[s.action];
                return (
                  <li key={s.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", `bg-${meta.tone}/12`, `text-${meta.tone}`)}>
                        <meta.icon size={15} />
                      </span>
                      {i < visible.length - 1 && <span className="mt-1 w-px flex-1 bg-paper/8" />}
                    </div>
                    <div className="flex-1 pb-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium">{s.itemName}</p>
                        <Badge tone={meta.tone}>{meta.label}</Badge>
                      </div>
                      <p className="mt-1 text-[13px] text-mist">{s.area}</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-mist">{s.coords} · {s.date} {s.time}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </GlassCard>
        </Reveal>

        {/* Faux map */}
        <Reveal delay={0.1}>
          <GlassCard className="relative overflow-hidden p-0">
            <div className="relative h-full min-h-[320px] bg-ink-0">
              {/* grid lines */}
              <div aria-hidden className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: "linear-gradient(#8b94a733 1px, transparent 1px), linear-gradient(90deg, #8b94a733 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
              <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle,#7C8CFF,transparent 70%)" }} />
              {/* pins */}
              {[{ x: "38%", y: "34%", tone: "beacon" }, { x: "62%", y: "48%", tone: "signal" }, { x: "48%", y: "66%", tone: "verify" }, { x: "30%", y: "58%", tone: "mist" }].map((p, i) => (
                <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: p.x, top: p.y }}>
                  <span className={cn("relative flex h-3 w-3 rounded-full", `bg-${p.tone}`)}>
                    <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", `bg-${p.tone}`)} />
                  </span>
                </span>
              ))}
              <div className="absolute bottom-4 left-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist">Scan locations · Golaghat</p>
                <p className="mt-0.5 font-mono text-[10px] text-paper/70">26.51°N 93.97°E</p>
              </div>
              <div className="absolute right-4 top-4 opacity-20"><QRPattern seed="map" size={56} className="text-paper" /></div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}
