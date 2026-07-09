import { useState } from "react";
import { Download, Plus, ShieldOff } from "lucide-react";
import { Badge, Button, GlassCard, Input, QRPattern } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { collections, qrBatches as seed, type QRBatch } from "../../data/mock";
import { cn } from "../../lib/utils";

const statusTone: Record<QRBatch["status"], "signal" | "verify" | "mist"> = {
  printing: "signal",
  live: "verify",
  archived: "mist",
};

function exportCSV(batch: QRBatch) {
  const rows = [["code", "batch", "collection", "status"]];
  for (let i = 0; i < 25; i++) {
    const code = "B2M-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    rows.push([code, batch.id, batch.collection, "unassigned"]);
  }
  const csv = rows.map((r) => r.join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${batch.id}-sample.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminQR() {
  const [batches, setBatches] = useState<QRBatch[]>(seed);
  const [size, setSize] = useState(2500);
  const [collection, setCollection] = useState(collections[0].name);
  const [disabled, setDisabled] = useState<Record<string, boolean>>({});

  const createBatch = () => {
    const nextNum = 15 + (batches.length - seed.length);
    const b: QRBatch = {
      id: `BATCH-2026-0${nextNum}`,
      collection,
      size,
      assigned: 0,
      active: 0,
      created: "Jul 09, 2026",
      status: "printing",
    };
    setBatches((bs) => [b, ...bs]);
  };

  const totalActive = batches.reduce((n, b) => n + b.active, 0);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="QR management"
        title={`${totalActive.toLocaleString()} codes in the wild`}
        sub="Generate print batches, track assignment, export for the press, and kill compromised codes instantly."
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
        {/* Batch generator */}
        <Reveal>
          <GlassCard glow="signal" className="h-fit">
            <div className="flex items-center gap-3">
              <QRPattern seed={`${collection}-${size}`} size={44} className="text-signal" />
              <div>
                <p className="font-medium">New print batch</p>
                <p className="text-[12px] text-mist">Unique codes, pre-linked to nothing</p>
              </div>
            </div>
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-mist" htmlFor="batch-collection">Collection</label>
                <select
                  id="batch-collection"
                  value={collection}
                  onChange={(e) => setCollection(e.target.value)}
                  className="h-11 w-full rounded-xl border border-paper/8 bg-ink-1 px-3.5 text-sm text-paper focus:border-signal/50 focus:outline-none"
                >
                  {collections.map((c) => <option key={c.slug}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1.5 flex justify-between text-[13px] font-medium text-mist" htmlFor="batch-size">
                  <span>Batch size</span>
                  <span className="font-mono text-paper">{size.toLocaleString()}</span>
                </label>
                <input id="batch-size" type="range" min={500} max={10000} step={500} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full accent-signal" />
              </div>
              <Button className="w-full" variant="signal" onClick={createBatch}><Plus size={15} /> Generate batch</Button>
            </div>
          </GlassCard>
        </Reveal>

        {/* Batches table */}
        <Reveal delay={0.08}>
          <GlassCard className="overflow-x-auto p-0">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-paper/8 font-mono text-[10px] uppercase tracking-[0.12em] text-mist">
                  <th className="px-5 py-3 font-medium">Batch</th>
                  <th className="px-5 py-3 font-medium">Collection</th>
                  <th className="px-5 py-3 font-medium">Assigned</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((b) => {
                  const pct = Math.round((b.assigned / b.size) * 100);
                  const isKilled = disabled[b.id];
                  return (
                    <tr key={b.id} className={cn("border-b border-paper/8 last:border-0 hover:bg-ink-2/40", isKilled && "opacity-45")}>
                      <td className="px-5 py-3.5">
                        <p className="font-mono text-paper">{b.id}</p>
                        <p className="text-[11px] text-mist">{b.created}</p>
                      </td>
                      <td className="px-5 py-3.5 text-mist">{b.collection}</td>
                      <td className="px-5 py-3.5">
                        <p className="font-mono text-[11px] text-mist">{b.assigned.toLocaleString()} / {b.size.toLocaleString()}</p>
                        <div className="mt-1.5 h-1 w-24 rounded-full bg-ink-3">
                          <div className="h-1 rounded-full bg-signal" style={{ width: `${pct}%` }} />
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge tone={isKilled ? "alert" : statusTone[b.status]}>{isKilled ? "disabled" : b.status}</Badge>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex justify-end gap-1.5">
                          <Button size="sm" variant="ghost" onClick={() => exportCSV(b)} aria-label={`Export ${b.id}`}><Download size={14} /></Button>
                          <Button size="sm" variant="ghost" onClick={() => setDisabled((d) => ({ ...d, [b.id]: !d[b.id] }))} aria-label={`Toggle ${b.id}`} className={isKilled ? "text-alert" : ""}>
                            <ShieldOff size={14} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}
