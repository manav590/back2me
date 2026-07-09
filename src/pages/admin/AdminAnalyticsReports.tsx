import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, Download, FileText } from "lucide-react";
import { Badge, Button, GlassCard, Stat } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { scanSeries } from "../../data/mock";

const tooltipStyle = {
  background: "#161B24",
  border: "1px solid rgba(242,243,245,0.1)",
  borderRadius: 12,
  fontSize: 12,
  color: "#F2F3F5",
};

const byCollection = [
  { name: "Essentials", scans: 3540 },
  { name: "Sport", scans: 2311 },
  { name: "Matte", scans: 1180 },
  { name: "Luggage", scans: 940 },
  { name: "Clear", scans: 612 },
];

export function AdminAnalytics() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader eyebrow="Analytics" title="How reunions happen" sub="Scan volume, collection performance and time-to-return across the network." />

      <div className="grid gap-4 sm:grid-cols-3">
        <Reveal><Stat label="Median time to return" value="41 min" tone="beacon" hint="From first scan" /></Reveal>
        <Reveal delay={0.05}><Stat label="Scans → notify" value="85%" tone="signal" hint="Finders who tap notify" /></Reveal>
        <Reveal delay={0.1}><Stat label="Lost-mode saves" value="312" tone="verify" hint="Items recovered this year" /></Reveal>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Reveal delay={0.1}>
          <GlassCard>
            <p className="mb-4 font-medium">Monthly scan volume</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scanSeries} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(242,243,245,0.05)" vertical={false} />
                  <XAxis dataKey="month" stroke="#8B94A7" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8B94A7" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "rgba(242,243,245,0.15)" }} />
                  <Line type="monotone" dataKey="scans" stroke="#7C8CFF" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="returns" stroke="#FFB25E" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </Reveal>
        <Reveal delay={0.15}>
          <GlassCard>
            <p className="mb-4 font-medium">Active codes by collection</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={byCollection} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#8B94A7" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8B94A7" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(242,243,245,0.04)" }} />
                  <Bar dataKey="scans" fill="#7C8CFF" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}

const exports = [
  { name: "Scans · full history", desc: "Every scan event with timestamps and areas", rows: "48,112 rows" },
  { name: "Orders · 2026", desc: "Payments, fulfillment stages, totals", rows: "4,891 rows" },
  { name: "Users · active", desc: "Accounts, plans, item counts", rows: "12,408 rows" },
];

const flags = [
  { id: "FLG-201", item: "House keys · B2M-3H8V-5T2N", reason: "Spam message from finder session", time: "2h ago", severity: "low" },
  { id: "FLG-198", item: "Camera · B2M-2X9B-7K3F", reason: "Reward dispute reported by owner", time: "Yesterday", severity: "medium" },
  { id: "FLG-192", item: "Wallet · B2M-8Q1D-3V6M", reason: "Repeated scans, possible code cloning", time: "3 days ago", severity: "high" },
];

const log = [
  "19:15:02 · scan · B2M-7F4K-2Q9X · notify sent (push, email)",
  "19:12:48 · relay · thread th_1 opened · finder session anon-4f21",
  "18:04:11 · batch · BATCH-2026-014 · 120 codes assigned",
  "16:40:33 · admin · order #1043 → printed",
  "14:22:09 · killswitch · code B2M-1A2B-3C4D disabled",
];

export function AdminReports() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader eyebrow="Reports" title="Exports & oversight" sub="Data out, abuse in check, and a paper trail for everything." />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Exports */}
        <Reveal>
          <GlassCard>
            <p className="mb-4 font-medium">Exports</p>
            <ul className="space-y-2">
              {exports.map((e) => (
                <li key={e.name} className="flex items-center gap-3 rounded-xl border border-paper/8 bg-ink-1/50 p-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-signal/12 text-signal"><FileText size={15} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium">{e.name}</p>
                    <p className="text-[12px] text-mist">{e.desc} · <span className="font-mono">{e.rows}</span></p>
                  </div>
                  <Button size="sm" variant="ghost" aria-label={`Download ${e.name}`}><Download size={14} /></Button>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>

        {/* Flag queue */}
        <Reveal delay={0.08}>
          <GlassCard>
            <div className="mb-4 flex items-center justify-between">
              <p className="font-medium">Abuse queue</p>
              <Badge tone="alert">{flags.length} open</Badge>
            </div>
            <ul className="space-y-2">
              {flags.map((f) => (
                <li key={f.id} className="rounded-xl border border-paper/8 bg-ink-1/50 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-[13px] font-medium">
                      <AlertTriangle size={14} className={f.severity === "high" ? "text-alert" : f.severity === "medium" ? "text-beacon" : "text-mist"} />
                      {f.id}
                    </p>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-mist">{f.time}</span>
                  </div>
                  <p className="mt-1 text-[12px] text-mist">{f.item}</p>
                  <p className="mt-0.5 text-[13px] text-paper/85">{f.reason}</p>
                  <div className="mt-2.5 flex gap-2">
                    <Button size="sm" variant="secondary">Review</Button>
                    <Button size="sm" variant="ghost">Dismiss</Button>
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      </div>

      {/* System log */}
      <Reveal delay={0.12} className="mt-4">
        <GlassCard>
          <p className="mb-4 font-medium">System log</p>
          <div className="space-y-1.5 rounded-xl border border-paper/8 bg-ink-0 p-4 font-mono text-[11px] leading-relaxed text-mist">
            {log.map((l) => <p key={l}>▪ {l}</p>)}
          </div>
        </GlassCard>
      </Reveal>
    </div>
  );
}
