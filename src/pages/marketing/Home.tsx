import { lazy, Suspense, useLayoutEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Gift,
  Infinity as InfinityIcon,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Check,
  X as XIcon,
} from "lucide-react";
import { Badge, Button, Eyebrow, GlassCard, QRPattern, StickerVisual } from "../../components/ui";
import { CountUp, Reveal, SplitReveal } from "../../components/motion";
import PhoneMock from "../../components/marketing/PhoneMock";
import FAQAccordion from "../../components/marketing/FAQAccordion";
import { faqs, products, testimonials, collections } from "../../data/mock";
import { inr } from "../../lib/utils";
import { useCart } from "../../store/cart";

const StickerScene = lazy(() => import("../../components/three/StickerScene"));

gsap.registerPlugin(ScrollTrigger);

/* ================================================================== */
/*  HERO                                                              */
/* ================================================================== */

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-0 h-[640px] w-[640px] rounded-full opacity-[0.13] blur-[130px]"
        style={{ background: "radial-gradient(circle, #7C8CFF, transparent 70%)" }}
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10">
          <Reveal>
            <Eyebrow>Lost → Found → Home</Eyebrow>
          </Reveal>
          <h1 className="display mt-5 text-[13vw] sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
            <SplitReveal lines={["Some things", "get lost.", "Nothing has to", "stay lost."]} />
          </h1>
          <Reveal delay={0.35}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-mist">
              A premium QR sticker on everything you carry. If it's ever lost, any stranger with a phone can send it
              home — without ever seeing who you are.
            </p>
          </Reveal>
          <Reveal delay={0.45} className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/shop">
              <Button size="lg">
                Get Back2Me <ArrowRight size={16} />
              </Button>
            </Link>
            <a href="#story">
              <Button variant="secondary" size="lg">
                Watch the story <ArrowDown size={15} />
              </Button>
            </a>
          </Reveal>
          <Reveal delay={0.55} className="mt-10 flex items-center gap-6 text-mist">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em]">No batteries</p>
            <span className="h-1 w-1 rounded-full bg-mist/40" />
            <p className="font-mono text-[10px] uppercase tracking-[0.14em]">No pairing</p>
            <span className="h-1 w-1 rounded-full bg-mist/40" />
            <p className="font-mono text-[10px] uppercase tracking-[0.14em]">No app for finders</p>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="relative h-[340px] sm:h-[460px] lg:h-[540px]">
          <Suspense fallback={<div className="skeleton-qr h-full w-full" />}>
            <StickerScene className="h-full w-full" />
          </Suspense>
        </Reveal>
      </div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <ArrowDown size={18} className="text-mist/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ================================================================== */
/*  THE STORY — six scenes threaded by the Return Path                */
/* ================================================================== */

function SceneShell({
  time,
  place,
  side,
  title,
  body,
  children,
}: {
  time: string;
  place: string;
  side: "left" | "right";
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <div className="relative z-10 mx-auto grid min-h-[88vh] max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
      <div className={side === "right" ? "lg:order-2" : ""}>
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
            <span className="text-signal">{time}</span> · {place}
          </p>
        </Reveal>
        <h2 className="display mt-4 text-4xl sm:text-5xl">
          <SplitReveal lines={title.split("\n")} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-mist">{body}</p>
        </Reveal>
      </div>
      <div className={side === "right" ? "lg:order-1" : ""}>{children}</div>
    </div>
  );
}

function EarbudsCase({ dim = false, highlight = false }: { dim?: boolean; highlight?: boolean }) {
  return (
    <div
      className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-[32px] border border-paper/10 transition-all duration-700 sm:h-52 sm:w-52"
      style={{
        background: "linear-gradient(145deg, #232a38, #12161f 65%)",
        boxShadow: "inset 0 1px 0 rgba(242,243,245,0.1), 0 30px 60px -30px rgba(0,0,0,0.8)",
        filter: dim ? "saturate(0.5) brightness(0.75)" : undefined,
      }}
    >
      <div className="h-9 w-16 rounded-full border border-paper/10 bg-ink-0/60" />
      {/* The sticker */}
      <div className="absolute bottom-3 right-3 w-14">
        <StickerVisual seed="B2M-7F4K-2Q9X" className="w-full" />
        {highlight && (
          <motion.span
            aria-hidden="true"
            className="absolute -inset-2 rounded-3xl border-2 border-beacon"
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: [0, 1, 1], scale: [0.7, 1.15, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.5, times: [0, 0.5, 1] }}
          />
        )}
      </div>
    </div>
  );
}

function SceneLoss() {
  return (
    <SceneShell
      time="18:42"
      place="Café Solstice"
      side="left"
      title={"She grabs her bag\nand goes."}
      body="Laptop, keys, phone — check. The earbud case stays on the table, exactly where she left it forty minutes ago. She won't notice until the bus."
    >
      <motion.div
        initial={{ x: 0, opacity: 1 }}
        whileInView={{ x: 24, opacity: 0.85 }}
        viewport={{ once: true, margin: "-160px" }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        <GlassCard className="mx-auto max-w-sm p-8">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.14em] text-mist">Table 4 · window seat</p>
          <EarbudsCase dim />
          <p className="mt-6 text-center text-[13px] text-mist">Left behind. Not lost — not yet.</p>
        </GlassCard>
      </motion.div>
    </SceneShell>
  );
}

function SceneFind() {
  return (
    <SceneShell
      time="19:11"
      place="Same table"
      side="right"
      title={"Someone\nnotices."}
      body="A stranger sits down with a flat white and spots the case. Most people want to do the right thing — they've just never had a way. Then they see the small sticker in the corner."
    >
      <GlassCard glow="beacon" className="mx-auto max-w-sm p-8">
        <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.14em] text-beacon">▪ Sticker spotted</p>
        <EarbudsCase highlight />
        <p className="mt-6 text-center text-[13px] text-mist">
          "Scan to return" — that's all it says. That's all it needs to say.
        </p>
      </GlassCard>
    </SceneShell>
  );
}

function SceneScan() {
  return (
    <SceneShell
      time="19:12"
      place="Any phone camera"
      side="left"
      title={"One scan.\nNo app. No account."}
      body="The camera recognizes the code instantly and opens a secure Back2Me page. The finder sees the item, a first name, and three simple ways to help. Nothing to install, nothing to sign up for."
    >
      <PhoneMock glow="signal">
        <div className="relative flex h-full flex-col items-center justify-center bg-ink-0">
          {/* Camera viewfinder */}
          <div className="relative flex h-48 w-48 items-center justify-center">
            {(["-top-0 -left-0 border-t-2 border-l-2 rounded-tl-2xl", "-top-0 -right-0 border-t-2 border-r-2 rounded-tr-2xl", "-bottom-0 -left-0 border-b-2 border-l-2 rounded-bl-2xl", "-bottom-0 -right-0 border-b-2 border-r-2 rounded-br-2xl"]).map((pos) => (
              <span key={pos} className={`absolute h-8 w-8 border-signal ${pos}`} />
            ))}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-140px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <QRPattern seed="B2M-7F4K-2Q9X" size={140} className="text-paper" />
            </motion.div>
            {/* Scan line */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-2 h-[2px] rounded bg-signal/90"
              style={{ boxShadow: "0 0 16px 2px rgba(124,140,255,0.7)" }}
              initial={{ top: "8%" }}
              whileInView={{ top: ["8%", "88%", "8%"] }}
              viewport={{ once: true, margin: "-140px" }}
              transition={{ duration: 2.2, delay: 0.4, ease: "easeInOut" }}
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-140px" }}
            transition={{ delay: 1.6, duration: 0.5 }}
            className="glass-strong absolute bottom-6 left-4 right-4 flex items-center gap-3 rounded-2xl px-4 py-3"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-signal/15 text-signal">
              <Sparkles size={15} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-medium text-paper">back2me.app/f/B2M-7F4K…</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-mist">Open secure page</p>
            </div>
          </motion.div>
        </div>
      </PhoneMock>
      <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
        SCAN · 26.5108°N 93.9701°E
      </p>
    </SceneShell>
  );
}

function SceneNotify() {
  return (
    <SceneShell
      time="19:12"
      place="Two streets away"
      side="right"
      title={"Her phone\nlights up."}
      body="Before she even knows the case is missing, Back2Me does. An instant alert with the scan time and approximate location — and not one detail about her exposed to anyone."
    >
      <PhoneMock glow="beacon">
        <div className="flex h-full flex-col items-center bg-gradient-to-b from-ink-2 to-ink-0 pt-16">
          <p className="font-mono text-[11px] tracking-[0.2em] text-mist">WED 19:12</p>
          <p className="display mt-1 text-6xl text-paper/90">19:12</p>
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-140px" }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.4 }}
            className="glass-strong glow-beacon mx-4 mt-10 w-[calc(100%-32px)] rounded-2xl p-4 text-left"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-beacon/15 text-beacon">
                <Bell size={16} />
              </span>
              <div>
                <p className="text-[13px] font-medium text-paper">Your earbuds were scanned</p>
                <p className="mt-0.5 text-[12px] leading-snug text-mist">
                  Near Café Solstice · just now. Someone wants to return them.
                </p>
              </div>
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.1 }}
            className="mt-6 font-mono text-[9px] uppercase tracking-[0.14em] text-mist"
          >
            ▪ Back2Me · instant alert
          </motion.p>
        </div>
      </PhoneMock>
    </SceneShell>
  );
}

function SceneMessage() {
  const bubbles = [
    { from: "finder", text: "Hi! Found your earbuds at Café Solstice — I'll leave them with the barista." },
    { from: "owner", text: "You're amazing. I'm five minutes away!" },
    { from: "finder", text: "No rush. Done ✨" },
  ] as const;

  return (
    <SceneShell
      time="19:14"
      place="Back2Me relay"
      side="left"
      title={"Two strangers talk.\nNeither is exposed."}
      body="Messages travel through the Back2Me relay. No phone numbers, no emails, no names beyond what she chose to show. Kindness shouldn't cost anyone their privacy."
    >
      <GlassCard className="mx-auto max-w-sm p-6">
        <div className="mb-4 flex items-center justify-between border-b border-paper/8 pb-3">
          <p className="text-[13px] font-medium">Anonymous finder</p>
          <Badge tone="signal">Relay · encrypted</Badge>
        </div>
        <div className="space-y-3">
          {bubbles.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ delay: 0.3 + i * 0.35, duration: 0.45 }}
              className={b.from === "owner" ? "flex justify-end" : "flex justify-start"}
            >
              <p
                className={
                  b.from === "owner"
                    ? "max-w-[80%] rounded-2xl rounded-br-md bg-paper px-4 py-2.5 text-[13px] leading-snug text-ink-0"
                    : "max-w-[80%] rounded-2xl rounded-bl-md bg-signal/15 px-4 py-2.5 text-[13px] leading-snug text-paper"
                }
              >
                {b.text}
              </p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </SceneShell>
  );
}

function SceneReturn() {
  return (
    <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.14] blur-[110px]"
        style={{ background: "radial-gradient(circle, #FFB25E, transparent 70%)" }}
      />
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
          <span className="text-beacon">19:23</span> · Café Solstice
        </p>
      </Reveal>
      <h2 className="display mt-5 text-5xl sm:text-7xl">
        <SplitReveal lines={["Reunited.", "41 minutes."]} />
      </h2>
      <Reveal delay={0.25}>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-mist">
          No reward needed, though she offered. Two strangers, one small sticker, and a story that ends the way these
          stories almost never do.
        </p>
      </Reveal>
    </div>
  );
}

function Story() {
  const storyRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    if (reduced) {
      path.style.strokeDasharray = "none";
      return;
    }
    const ctx = gsap.context(() => {
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: storyRef.current,
          start: "top 55%",
          end: "bottom 85%",
          scrub: 0.8,
        },
      });
    }, storyRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="story" ref={storyRef} className="relative">
      {/* The Return Path */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        viewBox="0 0 1000 2600"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="return-path" x1="0" y1="0" x2="0" y2="2600" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7C8CFF" stopOpacity="0.5" />
            <stop offset="0.42" stopColor="#7C8CFF" stopOpacity="0.85" />
            <stop offset="0.62" stopColor="#FFB25E" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFB25E" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          d="M500 0 C360 160 680 260 520 420 C400 540 320 620 470 760 L470 880 L700 880 L700 1040 L400 1040 L400 1200 L640 1200 L640 1320 C640 1460 360 1500 500 1660 C610 1790 680 1900 480 2060 C360 2180 620 2320 500 2470 L500 2600"
          stroke="url(#return-path)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative">
        <div className="mx-auto max-w-6xl px-6 pt-24 text-center">
          <Reveal>
            <Eyebrow className="justify-center">One true story, retold nightly</Eyebrow>
          </Reveal>
        </div>
        <SceneLoss />
        <SceneFind />
        <SceneScan />
        <SceneNotify />
        <SceneMessage />
        <SceneReturn />
      </div>
    </section>
  );
}

/* ================================================================== */
/*  PRODUCT PIVOT                                                     */
/* ================================================================== */

const sizeRow = [
  { size: "S", fits: "Earbuds · keys", seed: "B2M-S1", w: "w-16 sm:w-20" },
  { size: "M", fits: "Wallet · bottle", seed: "B2M-M1", w: "w-24 sm:w-28" },
  { size: "L", fits: "Laptop · camera", seed: "B2M-L1", w: "w-32 sm:w-40" },
  { size: "XL", fits: "Luggage · helmet", seed: "B2M-XL1", w: "w-44 sm:w-56" },
];

function ProductPivot() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16">
      <div className="text-center">
        <Reveal>
          <Eyebrow className="justify-center">The product</Eyebrow>
        </Reveal>
        <h2 className="display mx-auto mt-4 max-w-3xl text-4xl sm:text-6xl">
          <SplitReveal lines={["That sticker?", "That's Back2Me."]} />
        </h2>
        <Reveal delay={0.25}>
          <p className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-mist">
            Waterproof, UV-stable vinyl with 3M adhesive and a unique code inside every one. Four sizes cover
            everything you'd hate to lose.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 flex flex-wrap items-end justify-center gap-8 sm:gap-12">
        {sizeRow.map((s, i) => (
          <Reveal key={s.size} delay={i * 0.08} className="flex flex-col items-center gap-4">
            <StickerVisual seed={s.seed} className={s.w} />
            <div className="text-center">
              <p className="font-mono text-sm font-medium text-paper">{s.size}</p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-mist">{s.fits}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================================================================== */
/*  HOW IT WORKS                                                      */
/* ================================================================== */

const steps = [
  {
    n: "01",
    title: "Stick",
    body: "Peel a sticker and press it onto anything you carry. Thirty seconds, once, per item.",
  },
  {
    n: "02",
    title: "Register",
    body: "Enter the code in your dashboard, name the item, choose what finders may see. Your details stay yours.",
  },
  {
    n: "03",
    title: "Relax",
    body: "If it's ever lost, any phone that scans it alerts you instantly — time, place, and a private line to the finder.",
  },
];

function HowItWorksSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-32">
      <Reveal>
        <Eyebrow>How it works</Eyebrow>
        <h2 className="display mt-4 max-w-xl text-4xl sm:text-5xl">Three steps. Then forget about it.</h2>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08}>
            <GlassCard hover className="h-full">
              <p className="font-mono text-[11px] tracking-[0.16em] text-signal">{s.n}</p>
              <p className="display mt-4 text-2xl">{s.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-mist">{s.body}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2} className="mt-8">
        <Link to="/how-it-works" className="inline-flex items-center gap-2 text-sm text-signal transition-colors hover:text-paper">
          The full journey, in detail <ArrowRight size={15} />
        </Link>
      </Reveal>
    </section>
  );
}

/* ================================================================== */
/*  FEATURES                                                          */
/* ================================================================== */

const features = [
  { icon: Bell, title: "Instant alerts", body: "The moment your code is scanned, you know — time, and approximate area, on your phone." },
  { icon: ShieldCheck, title: "Private relay", body: "Finders and owners talk through Back2Me. Numbers, emails and names are never exchanged." },
  { icon: InfinityIcon, title: "Nothing to charge", body: "No battery, no Bluetooth, no range limit. A sticker works everywhere, forever." },
  { icon: Smartphone, title: "Any phone works", body: "Every smartphone camera opens the code. Finders need no app and no account." },
  { icon: MapPin, title: "Location, by consent", body: "Approximate area comes with every scan. Precise location only if the finder chooses to share it." },
  { icon: Gift, title: "Optional rewards", body: "Turn on Lost Mode and offer a reward. Finders see it the second they scan." },
];

function Features() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-32">
      <Reveal>
        <Eyebrow>Features</Eyebrow>
        <h2 className="display mt-4 max-w-xl text-4xl sm:text-5xl">Small sticker. Serious system.</h2>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.08}>
            <GlassCard hover className="h-full">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-signal/12 text-signal">
                <f.icon size={18} strokeWidth={1.6} />
              </span>
              <p className="mt-4 font-medium">{f.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{f.body}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================================================================== */
/*  WHY BACK2ME — vs Bluetooth trackers                               */
/* ================================================================== */

const comparison = [
  { label: "Batteries", b2m: "None, ever", tracker: "Replace every year" },
  { label: "Pairing & setup", b2m: "Stick it on", tracker: "Per-device pairing" },
  { label: "Finder needs", b2m: "Just a camera", tracker: "The right ecosystem" },
  { label: "Range", b2m: "Anywhere on Earth", tracker: "Nearby devices only" },
  { label: "Talks to the finder", b2m: "Anonymous relay chat", tracker: "No" },
  { label: "Cost per item", b2m: "~₹130", tracker: "₹3,000+" },
];

function WhyBack2Me() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-32">
      <Reveal>
        <Eyebrow>Why Back2Me</Eyebrow>
        <h2 className="display mt-4 max-w-2xl text-4xl sm:text-5xl">Trackers find things. Back2Me brings them back.</h2>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-mist">
          A tracker tells you where your item is. It doesn't hand the person standing next to it a way to help. That
          handshake is the whole point.
        </p>
      </Reveal>

      <Reveal delay={0.15} className="mt-12">
        <div className="overflow-hidden rounded-glass border border-paper/8">
          <div className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-paper/8 bg-ink-1/60 px-5 py-4 sm:px-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist" />
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-beacon">Back2Me</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist">Bluetooth trackers</p>
          </div>
          {comparison.map((row) => (
            <div key={row.label} className="grid grid-cols-[1.2fr_1fr_1fr] items-center border-b border-paper/8 px-5 py-4 last:border-0 sm:px-8">
              <p className="pr-3 text-[13px] text-mist sm:text-sm">{row.label}</p>
              <p className="flex items-center gap-2 pr-3 text-[13px] font-medium text-paper sm:text-sm">
                <Check size={14} className="shrink-0 text-verify" /> {row.b2m}
              </p>
              <p className="flex items-center gap-2 text-[13px] text-mist sm:text-sm">
                <XIcon size={14} className="shrink-0 text-mist/50" /> {row.tracker}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Stats */}
      <div className="mt-16 grid gap-4 sm:grid-cols-3">
        {[
          { to: 6412, suffix: "", label: "Belongings on their way home" },
          { to: 79, suffix: "%", label: "Scanned items returned" },
          { to: 41, suffix: " min", label: "Average scan-to-reunion" },
        ].map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <GlassCard className="py-10 text-center">
              <p className="display text-5xl text-beacon">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mist">{s.label}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================================================================== */
/*  SHOP PREVIEW                                                      */
/* ================================================================== */

function ShopPreview() {
  const add = useCart((s) => s.add);
  const featured = products.slice(0, 4);

  return (
    <section className="mx-auto max-w-6xl px-6 pt-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <Eyebrow>Shop</Eyebrow>
          <h2 className="display mt-4 text-4xl sm:text-5xl">Pick your pack</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-signal transition-colors hover:text-paper">
            All collections <ArrowRight size={15} />
          </Link>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((p, i) => {
          const tint = collections.find((c) => c.slug === p.collection)?.tint ?? "#7C8CFF";
          return (
            <Reveal key={p.slug} delay={i * 0.07}>
              <GlassCard hover className="flex h-full flex-col p-5">
                <Link to={`/shop/product/${p.slug}`} className="block">
                  <div className="relative">
                    {p.badge && <Badge tone="beacon" className="absolute -left-1 -top-1 z-10">{p.badge}</Badge>}
                    <StickerVisual seed={p.slug} tint={tint} className="mx-auto w-32 py-2" />
                  </div>
                  <p className="mt-4 font-medium">{p.name}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-mist">
                    {p.count} stickers · {p.sizes.join(" · ")}
                  </p>
                </Link>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <p className="text-sm font-medium">
                    {inr(p.price)}
                    {p.compareAt && <span className="ml-2 text-xs text-mist line-through">{inr(p.compareAt)}</span>}
                  </p>
                  <Button size="sm" variant="secondary" onClick={() => add(p.slug)}>
                    Add
                  </Button>
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ================================================================== */
/*  TESTIMONIALS                                                      */
/* ================================================================== */

function Testimonials() {
  const doubled = [...testimonials, ...testimonials];
  return (
    <section className="pt-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow>Reunions</Eyebrow>
          <h2 className="display mt-4 max-w-xl text-4xl sm:text-5xl">Stories that came back</h2>
        </Reveal>
      </div>
      <div className="relative mt-12 overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
        <div className="animate-marquee flex w-max gap-4 pr-4">
          {doubled.map((t, i) => (
            <div key={i} className="glass w-[320px] shrink-0 p-6 sm:w-[380px]">
              <QRPattern seed={t.name} size={28} className="text-signal/60" />
              <p className="mt-4 text-[15px] leading-relaxed text-paper/90">"{t.quote}"</p>
              <p className="mt-5 text-sm font-medium">{t.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-mist">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  FAQ + CTA                                                         */
/* ================================================================== */

function FAQSection() {
  return (
    <section className="mx-auto max-w-3xl px-6 pt-32">
      <Reveal className="text-center">
        <Eyebrow className="justify-center">FAQ</Eyebrow>
        <h2 className="display mt-4 text-4xl sm:text-5xl">Fair questions</h2>
      </Reveal>
      <Reveal delay={0.15} className="mt-10">
        <FAQAccordion items={faqs.slice(0, 5)} />
      </Reveal>
      <Reveal delay={0.2} className="mt-6 text-center">
        <Link to="/faq" className="inline-flex items-center gap-2 text-sm text-signal transition-colors hover:text-paper">
          All questions answered <ArrowRight size={15} />
        </Link>
      </Reveal>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative mx-auto mt-32 max-w-5xl overflow-hidden px-6">
      <div className="glass relative overflow-hidden px-6 py-20 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-[0.16] blur-[100px]"
          style={{ background: "radial-gradient(circle, #FFB25E, transparent 70%)" }}
        />
        <Reveal>
          <h2 className="display relative mx-auto max-w-2xl text-4xl sm:text-6xl">
            Protect everything you'd hate to lose.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="relative mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-mist">
            Six stickers, thirty seconds each, and every important thing you own knows its way home.
          </p>
        </Reveal>
        <Reveal delay={0.25} className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/shop">
            <Button size="lg">
              Get the Starter Pack <ArrowRight size={16} />
            </Button>
          </Link>
          <Link to="/f/B2M-7F4K-2Q9X">
            <Button variant="secondary" size="lg">Try a live scan</Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================== */

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <Hero />
      <Story />
      <ProductPivot />
      <HowItWorksSection />
      <Features />
      <WhyBack2Me />
      <ShopPreview />
      <Testimonials />
      <FAQSection />
      <CTA />
    </div>
  );
}
