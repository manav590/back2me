import { useState } from "react";
import { ArrowRight, Package } from "lucide-react";
import { Badge, Button, GlassCard, Stat } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { adminOrders as seed, type AdminOrder } from "../../data/mock";
import { cn, inr } from "../../lib/utils";

const stages = ["paid", "printed", "shipped", "delivered"] as const;
const tone: Record<string, "mist" | "signal" | "beacon" | "verify"> = { paid: "mist", printed: "signal", shipped: "beacon", delivered: "verify" };

export default function AdminOrders() {
  const [orders, setOrders] = useState<AdminOrder[]>(seed);
  const [filter, setFilter] = useState<string>("all");

  const advance = (id: string) =>
    setOrders((os) =>
      os.map((o) => {
        if (o.id !== id) return o;
        const i = stages.indexOf(o.status);
        return i < stages.length - 1 ? { ...o, status: stages[i + 1] } : o;
      })
    );

  const visible = filter === "all" ? orders : orders.filter((o) => o.status === filter);
  const pipeline = stages.map((s) => ({ stage: s, count: orders.filter((o) => o.status === s).length }));

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader eyebrow="Orders" title="Fulfillment pipeline" sub="Move each pack from payment to doorstep. Advancing a stage notifies the customer automatically." />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        {pipeline.map((p, i) => (
          <Reveal key={p.stage} delay={i * 0.05}>
            <button onClick={() => setFilter(filter === p.stage ? "all" : p.stage)} className="w-full text-left">
              <GlassCard className={cn("p-5 transition-colors", filter === p.stage && "border-signal/40")}>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist">{p.stage}</p>
                <p className="display mt-2 text-3xl">{p.count}</p>
              </GlassCard>
            </button>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <GlassCard className="overflow-x-auto p-0">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-paper/8 font-mono text-[10px] uppercase tracking-[0.12em] text-mist">
                <th className="px-6 py-3 font-medium">Order</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Items</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Total</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((o) => {
                const next = stages[stages.indexOf(o.status) + 1];
                return (
                  <tr key={o.id} className="border-b border-paper/8 last:border-0 hover:bg-ink-2/40">
                    <td className="px-6 py-3.5 font-mono text-mist">{o.id}</td>
                    <td className="px-6 py-3.5">{o.customer}</td>
                    <td className="px-6 py-3.5 text-mist">{o.itemsLabel}</td>
                    <td className="px-6 py-3.5 text-mist">{o.date}</td>
                    <td className="px-6 py-3.5">{inr(o.total)}</td>
                    <td className="px-6 py-3.5"><Badge tone={tone[o.status]}>{o.status}</Badge></td>
                    <td className="px-6 py-3.5 text-right">
                      {next ? (
                        <Button size="sm" variant="secondary" onClick={() => advance(o.id)}>
                          Mark {next} <ArrowRight size={13} />
                        </Button>
                      ) : (
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-verify">Complete</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {visible.length === 0 && (
            <p className="flex items-center justify-center gap-2 py-10 text-[13px] text-mist"><Package size={15} /> No orders in this stage.</p>
          )}
        </GlassCard>
      </Reveal>
    </div>
  );
}
