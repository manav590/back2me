import { useState } from "react";
import { motion } from "framer-motion";
import { Gift, MapPin, ShieldAlert, ShieldCheck } from "lucide-react";
import { Badge, GlassCard, StickerVisual, Toggle } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { items } from "../../data/mock";
import { inr } from "../../lib/utils";

export default function LostMode() {
  const [state, setState] = useState<Record<string, { lost: boolean; reward: number }>>(
    Object.fromEntries(items.map((i) => [i.id, { lost: i.status === "lost", reward: i.reward ?? 0 }]))
  );

  const lostCount = Object.values(state).filter((s) => s.lost).length;
  const set = (id: string, patch: Partial<{ lost: boolean; reward: number }>) =>
    setState((s) => ({ ...s, [id]: { ...s[id], ...patch } }));

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow="Lost Mode"
        title="Lost something?"
        sub="Flip an item to Lost Mode and finders see urgency, your message, and any reward the instant they scan. Turn it off the moment it's back."
      />

      <Reveal className="mb-6">
        <GlassCard className={lostCount ? "border-alert/25 bg-alert/[0.05]" : "border-verify/20 bg-verify/[0.04]"}>
          <div className="flex items-center gap-4">
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${lostCount ? "bg-alert/15 text-alert" : "bg-verify/15 text-verify"}`}>
              {lostCount ? <ShieldAlert size={22} /> : <ShieldCheck size={22} />}
            </span>
            <div>
              <p className="text-lg font-medium">{lostCount ? `${lostCount} item in Lost Mode` : "Everything is safe"}</p>
              <p className="text-[13px] text-mist">{lostCount ? "Scans on these items are being watched closely." : "No items are currently marked as lost."}</p>
            </div>
          </div>
        </GlassCard>
      </Reveal>

      <div className="space-y-3">
        {items.map((it, i) => {
          const s = state[it.id];
          return (
            <Reveal key={it.id} delay={i * 0.04}>
              <GlassCard className={s.lost ? "border-alert/25" : ""}>
                <div className="flex items-center gap-4">
                  <StickerVisual seed={it.stickerId} className="w-14 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 font-medium"><span role="img" aria-hidden>{it.emoji}</span> {it.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-mist">{it.stickerId}</p>
                  </div>
                  {s.lost && <Badge tone="alert">Lost</Badge>}
                  <Toggle checked={s.lost} onChange={(v) => set(it.id, { lost: v })} danger label={`Lost Mode for ${it.name}`} />
                </div>
                {s.lost && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 flex items-center gap-3 overflow-hidden border-t border-paper/8 pt-4">
                    <Gift size={16} className="shrink-0 text-beacon" />
                    <span className="text-[13px] text-mist">Reward</span>
                    <input type="range" min={0} max={2000} step={100} value={s.reward} onChange={(e) => set(it.id, { reward: Number(e.target.value) })} className="flex-1 accent-beacon" />
                    <span className="w-20 text-right font-mono text-sm text-beacon">{s.reward ? inr(s.reward) : "None"}</span>
                    <span className="hidden items-center gap-1 text-[11px] text-mist sm:flex"><MapPin size={11} /> tracking scans</span>
                  </motion.div>
                )}
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
