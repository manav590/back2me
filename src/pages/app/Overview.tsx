import { Link } from "react-router-dom";
import { ArrowRight, Bell, MapPin, MessageCircle, Package, PlusCircle, ShieldAlert } from "lucide-react";
import { Badge, Button, GlassCard, Stat, StatusPip, StickerVisual } from "../../components/ui";
import { Reveal } from "../../components/motion";
import { items, scans, threads } from "../../data/mock";

const toneClass: Record<string, string> = {
  beacon: "bg-beacon/12 text-beacon",
  signal: "bg-signal/12 text-signal",
  alert: "bg-alert/12 text-alert",
  verify: "bg-verify/12 text-verify",
};

const activity = [
  { icon: Bell, tone: "beacon", text: "AirPods Pro scanned near Café Solstice", time: "Today · 19:15" },
  { icon: MessageCircle, tone: "signal", text: "New message from an anonymous finder", time: "Today · 19:16" },
  { icon: ShieldAlert, tone: "alert", text: "House keys switched to Lost Mode", time: "Yesterday · 08:40" },
  { icon: Package, tone: "verify", text: "Order #1042 shipped — Sport Pack", time: "Jul 01" },
  { icon: MapPin, tone: "signal", text: "Hydro flask location shared by finder", time: "Jun 28 · 14:20" },
] as const;

export default function Overview() {
  const protectedCount = items.filter((i) => i.status !== "unregistered").length;
  const lostCount = items.filter((i) => i.status === "lost").length;
  const unread = threads.filter((t) => t.unread).length;

  return (
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">Good evening</p>
        <h1 className="display mt-2 text-4xl sm:text-5xl">Everything's accounted for, Ana.</h1>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal><Stat label="Items protected" value={String(protectedCount)} hint="Across 4 categories" /></Reveal>
        <Reveal delay={0.05}><Stat label="Scans · 30 days" value={String(scans.length)} tone="signal" hint="2 led to returns" /></Reveal>
        <Reveal delay={0.1}><Stat label="Active chats" value={String(unread)} tone="beacon" hint="Awaiting your reply" /></Reveal>
        <Reveal delay={0.15}><Stat label="In Lost Mode" value={String(lostCount)} tone={lostCount ? "alert" : undefined} hint={lostCount ? "House keys" : "Nothing lost"} /></Reveal>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        {/* Activity */}
        <Reveal delay={0.1}>
          <GlassCard className="h-full">
            <div className="mb-5 flex items-center justify-between">
              <p className="font-medium">Recent activity</p>
              <Link to="/app/scans" className="text-[13px] text-signal hover:text-paper">View all</Link>
            </div>
            <ul className="space-y-1">
              {activity.map((a, i) => (
                <li key={i} className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-ink-2/50">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${toneClass[a.tone]}`}>
                    <a.icon size={16} strokeWidth={1.7} />
                  </span>
                  <p className="flex-1 text-[13px] text-paper/90">{a.text}</p>
                  <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-mist">{a.time}</p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>

        {/* Quick actions + items peek */}
        <Reveal delay={0.15}>
          <div className="flex h-full flex-col gap-4">
            <GlassCard>
              <p className="mb-4 font-medium">Quick actions</p>
              <div className="grid grid-cols-2 gap-2">
                <Link to="/app/register"><Button variant="secondary" size="sm" className="w-full"><PlusCircle size={15} /> Register</Button></Link>
                <Link to="/app/lost-mode"><Button variant="danger" size="sm" className="w-full"><ShieldAlert size={15} /> Lost Mode</Button></Link>
              </div>
            </GlassCard>
            <GlassCard className="flex-1">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-medium">Your items</p>
                <Link to="/app/items" className="text-[13px] text-signal hover:text-paper">All</Link>
              </div>
              <ul className="space-y-2">
                {items.slice(0, 3).map((it) => (
                  <li key={it.id}>
                    <Link to={`/app/items/${it.id}`} className="flex items-center gap-3 rounded-xl border border-paper/8 bg-ink-1/50 p-2.5 transition-colors hover:border-paper/15">
                      <StickerVisual seed={it.stickerId} className="w-10 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium">{it.name}</p>
                        <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-mist">{it.stickerId}</p>
                      </div>
                      <StatusPip status={it.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </Reveal>
      </div>

      {/* Lost mode banner */}
      {lostCount > 0 && (
        <Reveal delay={0.2} className="mt-4">
          <GlassCard className="flex flex-wrap items-center justify-between gap-4 border-alert/25 bg-alert/[0.06]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-alert/15 text-alert"><ShieldAlert size={18} /></span>
              <div>
                <p className="text-sm font-medium">You have {lostCount} item in Lost Mode</p>
                <p className="text-[13px] text-mist">Finders see urgency and your reward the moment they scan.</p>
              </div>
            </div>
            <Link to="/app/lost-mode"><Button variant="danger" size="sm">Manage <ArrowRight size={14} /></Button></Link>
          </GlassCard>
        </Reveal>
      )}
    </div>
  );
}
