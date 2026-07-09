import { Link } from "react-router-dom";
import { ArrowRight, Droplets, ScanLine, Shield, Sun, Timer, Waves } from "lucide-react";
import { Badge, Button, Eyebrow, GlassCard, QRPattern, StickerVisual } from "../../components/ui";
import { Reveal, SplitReveal } from "../../components/motion";

const journey = [
  {
    n: "01",
    who: "You",
    title: "Stick it on",
    body: "Clean the surface, peel, press for ten seconds. The 3M adhesive bonds permanently to plastic, metal, glass and hard fabric panels — and the laminate shrugs off rain, sun and keys-in-the-same-pocket abuse.",
  },
  {
    n: "02",
    who: "You",
    title: "Register in a minute",
    body: "Every sticker carries a unique code. Enter it in your dashboard, name the item, add a photo if you like, and decide exactly what a finder may see — a first name at most.",
  },
  {
    n: "03",
    who: "A stranger",
    title: "They scan, you know",
    body: "Any phone camera opens your item's secure page instantly. No app, no account, no friction. The moment it loads, you get an alert with the time and approximate area.",
  },
  {
    n: "04",
    who: "Both of you",
    title: "Talk through the relay",
    body: "The finder can message you anonymously and, if they choose, share their precise location. Phone numbers and emails are never exchanged — Back2Me carries every word between you.",
  },
  {
    n: "05",
    who: "Your item",
    title: "It comes home",
    body: "Arrange a pickup, a safe drop-off, or a hand to the café counter. Most reunions happen within the hour. Lost Mode and optional rewards cover the harder cases.",
  },
];

const durability = [
  { icon: Droplets, label: "Waterproof laminate" },
  { icon: Sun, label: "UV-stable inks" },
  { icon: Waves, label: "Sweat & salt resistant" },
  { icon: Shield, label: "30% damage-tolerant code" },
  { icon: Timer, label: "5+ year outdoor life" },
  { icon: ScanLine, label: "Scans from any angle" },
];

export default function HowItWorks() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-36">
      <div className="max-w-2xl">
        <Reveal>
          <Eyebrow>How it works</Eyebrow>
        </Reveal>
        <h1 className="display mt-4 text-5xl sm:text-6xl">
          <SplitReveal lines={["The whole journey,", "start to home."]} />
        </h1>
        <Reveal delay={0.25}>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-mist">
            Five moments. Two of them are yours and take a minute combined. The rest happen on their own, the day you
            need them to.
          </p>
        </Reveal>
      </div>

      {/* Journey steps */}
      <div className="mt-16 space-y-4">
        {journey.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.05}>
            <GlassCard hover className="grid gap-6 sm:grid-cols-[100px_140px_1fr] sm:items-center sm:p-8">
              <p className="display text-4xl text-signal/70">{s.n}</p>
              <Badge tone={s.who === "A stranger" ? "beacon" : s.who === "Both of you" ? "verify" : "signal"}>{s.who}</Badge>
              <div>
                <p className="text-lg font-medium">{s.title}</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">{s.body}</p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>

      {/* Durability */}
      <section className="mt-28 grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <Eyebrow>Built to outlast the item</Eyebrow>
            <h2 className="display mt-4 text-4xl sm:text-5xl">Premium materials, boring reliability</h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mist">
              A rescue system only works if it's still there on the bad day. Every sticker is precision-cut vinyl with
              a protective laminate, and every code carries heavy error correction — scratch it, soak it, fade it, it
              still scans.
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {durability.map((d, i) => (
              <Reveal key={d.label} delay={i * 0.05}>
                <div className="flex items-center gap-3 rounded-2xl border border-paper/8 bg-ink-1/60 px-4 py-3.5">
                  <d.icon size={17} strokeWidth={1.6} className="shrink-0 text-signal" />
                  <p className="text-[13px] text-paper/90">{d.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.15} className="relative">
          <GlassCard glow="signal" className="mx-auto flex max-w-sm flex-col items-center gap-6 p-10">
            <StickerVisual seed="B2M-DEMO-SPEC" className="w-48" label="Scan to return" />
            <div className="w-full space-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-mist">
              <div className="flex justify-between border-b border-paper/8 pb-2"><span>Material</span><span className="text-paper">Cast vinyl</span></div>
              <div className="flex justify-between border-b border-paper/8 pb-2"><span>Adhesive</span><span className="text-paper">3M high-tack</span></div>
              <div className="flex justify-between border-b border-paper/8 pb-2"><span>Finish</span><span className="text-paper">Soft-touch laminate</span></div>
              <div className="flex justify-between"><span>Error correction</span><span className="text-paper">Level H · 30%</span></div>
            </div>
          </GlassCard>
        </Reveal>
      </section>

      {/* Privacy strip */}
      <section className="mt-28">
        <GlassCard className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-[auto_1fr_auto]">
          <QRPattern seed="privacy" size={72} className="hidden text-signal/70 lg:block" />
          <div>
            <Reveal>
              <h2 className="display text-3xl sm:text-4xl">Privacy isn't a setting. It's the architecture.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist">
                The code on your sticker points to Back2Me, never to you. Finders see only what you approve. Messages
                travel through our relay, location sharing is always the finder's explicit choice, and you can disable
                any sticker instantly if it's compromised.
              </p>
            </Reveal>
          </div>
          <Link to="/faq">
            <Button variant="secondary">Privacy FAQ <ArrowRight size={15} /></Button>
          </Link>
        </GlassCard>
      </section>

      {/* CTA */}
      <section className="mt-24 text-center">
        <Reveal>
          <h2 className="display text-4xl sm:text-5xl">Ready in thirty seconds.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop"><Button size="lg">Shop sticker packs <ArrowRight size={16} /></Button></Link>
            <Link to="/f/B2M-7F4K-2Q9X"><Button variant="secondary" size="lg">See what a finder sees</Button></Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
