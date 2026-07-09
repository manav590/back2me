import { Area, AreaChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Badge, GlassCard, Stat } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { adminOrders, scanSeries } from "../../data/mock";
import { inr } from "../../lib/utils";

const funnel = [
  { name: "Scanned", value: 2140, color: "#7C8CFF" },
  { name: "Notified", value: 1820, color: "#9BA6FF" },
  { name: "Messaged", value: 1290, color: "#FFB25E" },
  { name: "Returned", value: 1704 - 0, color: "#4ADE9E" },
];

const tooltipStyle = {
  background: "#161B24",
  border: "1px solid rgba(242,243,245,0.1)",
  borderRadius: 12,
  fontSize: 12,
  color: "#F2F3F5",
};

const statusTone: Record<string, "signal" | "beacon" | "verify" | "mist"> = {
  paid: "mist",
  printed: "signal",
  shipped: "beacon",
  delivered: "verify",
};

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader eyebrow="Overview" title="The network, this month" sub="Scans, reunions and revenue across every sticker in the wild." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal><Stat label="Active users" value="12,408" hint="+9.2% vs last month" /></Reveal>
        <Reveal delay={0.05}><Stat label="MRR" value="₹4.1L" tone="beacon" hint="+14% vs last month" /></Reveal>
        <Reveal delay={0.1}><Stat label="Scans / day" value="71" tone="signal" hint="7-day average" /></Reveal>
        <Reveal delay={0.15}><Stat label="Return rate" value="79%" tone="verify" hint="Scanned → reunited" /></Reveal>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        {/* Scans over time */}
        <Reveal delay={0.1}>
          <GlassCard>
            <div className="mb-4 flex items-center justify-between">
              <p className="font-medium">Scans & returns · 2026</p>
              <Badge tone="signal">Live</Badge>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={scanSeries} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gScans" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7C8CFF" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#7C8CFF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gReturns" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4ADE9E" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#4ADE9E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#8B94A7" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8B94A7" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "rgba(242,243,245,0.15)" }} />
                  <Area type="monotone" dataKey="scans" stroke="#7C8CFF" strokeWidth={2} fill="url(#gScans)" />
                  <Area type="monotone" dataKey="returns" stroke="#4ADE9E" strokeWidth={2} fill="url(#gReturns)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </Reveal>

        {/* Funnel donut */}
        <Reveal delay={0.15}>
          <GlassCard className="flex h-full flex-col">
            <p className="font-medium">Scan → return funnel</p>
            <div className="relative flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={funnel} dataKey="value" innerRadius="62%" outerRadius="85%" paddingAngle={3} stroke="none">
                    {funnel.map((f) => <Cell key={f.name} fill={f.color} />)}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <p className="display text-3xl text-verify">79%</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-mist">come home</p>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {funnel.map((f) => (
                <p key={f.name} className="flex items-center gap-2 text-[12px] text-mist">
                  <span className="h-2 w-2 rounded-full" style={{ background: f.color }} /> {f.name}
                </p>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>

      {/* Recent orders */}
      <Reveal delay={0.2} className="mt-4">
        <GlassCard className="p-0">
          <div className="flex items-center justify-between px-6 py-4">
            <p className="font-medium">Recent orders</p>
            <Link to="/admin/orders" className="flex items-center gap-1 text-[13px] text-signal hover:text-paper">All orders <ArrowUpRight size={13} /></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-y border-paper/8 font-mono text-[10px] uppercase tracking-[0.12em] text-mist">
                  <th className="px-6 py-3 font-medium">Order</th>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium">Items</th>
                  <th className="px-6 py-3 font-medium">Total</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {adminOrders.slice(0, 5).map((o) => (
                  <tr key={o.id} className="border-b border-paper/8 last:border-0 hover:bg-ink-2/40">
                    <td className="px-6 py-3.5 font-mono text-mist">{o.id}</td>
                    <td className="px-6 py-3.5">{o.customer}</td>
                    <td className="px-6 py-3.5 text-mist">{o.itemsLabel}</td>
                    <td className="px-6 py-3.5">{inr(o.total)}</td>
                    <td className="px-6 py-3.5"><Badge tone={statusTone[o.status]}>{o.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </Reveal>
    </div>
  );
}
