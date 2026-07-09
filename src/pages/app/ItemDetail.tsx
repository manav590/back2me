import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Download, ExternalLink, Gift, MapPin, ScanLine, ShieldAlert } from "lucide-react";
import { Badge, Button, GlassCard, Input, QRPattern, StatusPip, StickerVisual, Toggle } from "../../components/ui";
import { Reveal } from "../../components/motion";
import { items, scans } from "../../data/mock";
import { inr } from "../../lib/utils";

export default function ItemDetail() {
  const { id } = useParams();
  const item = items.find((i) => i.id === id) ?? items[0];
  const [lost, setLost] = useState(item.status === "lost");
  const [reward, setReward] = useState(item.reward ?? 0);
  const [showFirstName, setShowFirstName] = useState(true);

  const itemScans = scans.filter((s) => s.itemId === item.id);

  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <Link to="/app/items" className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-paper">
          <ArrowLeft size={15} /> All items
        </Link>
      </Reveal>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.3fr]">
        {/* QR + identity */}
        <Reveal>
          <GlassCard glow={lost ? undefined : "signal"} className="flex flex-col items-center text-center">
            <div className="flex w-full items-center justify-between">
              <Badge tone="mist">{item.category}</Badge>
              <StatusPip status={lost ? "lost" : "protected"} />
            </div>
            <div className="my-6 rounded-3xl border border-paper/8 bg-ink-0 p-6">
              <QRPattern seed={item.stickerId} size={180} className="text-paper" />
            </div>
            <p className="display text-2xl">{item.emoji} {item.name}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-mist">{item.stickerId}</p>
            <p className="mt-1 text-[12px] text-mist">Registered {item.registered}</p>
            <div className="mt-6 flex w-full gap-2">
              <Button variant="secondary" size="sm" className="flex-1"><Download size={14} /> Save QR</Button>
              <Link to={`/f/${item.stickerId}`} target="_blank" className="flex-1">
                <Button variant="secondary" size="sm" className="w-full"><ExternalLink size={14} /> Finder view</Button>
              </Link>
            </div>
          </GlassCard>
        </Reveal>

        <div className="space-y-4">
          {/* Lost mode */}
          <Reveal delay={0.05}>
            <GlassCard className={lost ? "border-alert/25 bg-alert/[0.05]" : ""}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${lost ? "bg-alert/15 text-alert" : "bg-ink-2 text-mist"}`}>
                    <ShieldAlert size={18} />
                  </span>
                  <div>
                    <p className="font-medium">Lost Mode</p>
                    <p className="text-[13px] text-mist">{lost ? "Finders see urgency and your reward" : "Turn on if this item goes missing"}</p>
                  </div>
                </div>
                <Toggle checked={lost} onChange={setLost} danger label="Lost Mode" />
              </div>
              {lost && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-5 space-y-4 overflow-hidden border-t border-paper/8 pt-5">
                  <div className="flex items-center gap-3">
                    <Gift size={16} className="text-beacon" />
                    <div className="flex-1">
                      <label className="text-[13px] text-mist">Reward (optional)</label>
                      <input
                        type="range" min={0} max={2000} step={100} value={reward}
                        onChange={(e) => setReward(Number(e.target.value))}
                        className="mt-1 w-full accent-beacon"
                      />
                    </div>
                    <span className="w-20 text-right font-mono text-sm text-beacon">{reward ? inr(reward) : "None"}</span>
                  </div>
                  <Input label="Message to finder" placeholder="These mean a lot to me — thank you for helping!" />
                </motion.div>
              )}
            </GlassCard>
          </Reveal>

          {/* Finder-facing settings */}
          <Reveal delay={0.1}>
            <GlassCard>
              <p className="font-medium">What finders see</p>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-[13px] text-mist">Show my first name</p>
                <Toggle checked={showFirstName} onChange={setShowFirstName} label="Show first name" />
              </div>
              <div className="mt-4 rounded-2xl border border-paper/8 bg-ink-0 p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-mist">Finder preview</p>
                <p className="mt-2 text-sm">You found <span className="text-paper">{showFirstName ? "Ana's" : "someone's"} {item.name.toLowerCase()}</span></p>
              </div>
            </GlassCard>
          </Reveal>

          {/* Scan history */}
          <Reveal delay={0.15}>
            <GlassCard>
              <p className="mb-4 font-medium">Scan history</p>
              {itemScans.length === 0 ? (
                <p className="py-6 text-center text-[13px] text-mist">No scans yet. That's the goal.</p>
              ) : (
                <ul className="space-y-4">
                  {itemScans.map((s) => (
                    <li key={s.id} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-signal/12 text-signal"><ScanLine size={14} /></span>
                        <span className="mt-1 w-px flex-1 bg-paper/8" />
                      </div>
                      <div className="flex-1 pb-1">
                        <p className="text-[13px] text-paper/90">{s.area}</p>
                        <p className="mt-0.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-mist">
                          <MapPin size={10} /> {s.coords} · {s.date} {s.time}
                        </p>
                      </div>
                      <Badge tone={s.action === "notified" ? "beacon" : s.action === "messaged" ? "signal" : "mist"}>{s.action}</Badge>
                    </li>
                  ))}
                </ul>
              )}
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
