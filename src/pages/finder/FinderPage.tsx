import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  Check,
  Gift,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { Badge, Button, Logo, QRPattern, StickerVisual } from "../../components/ui";
import { items, type Item } from "../../data/mock";
import { cn } from "../../lib/utils";

type View = "home" | "chat" | "location" | "done";

/* ------------------------- Pixel confetti ------------------------- */

function PixelConfetti() {
  const reduced = useReducedMotion();
  if (reduced) return null;
  const pieces = Array.from({ length: 26 }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 260,
    y: -60 - Math.random() * 180,
    r: (Math.random() - 0.5) * 220,
    d: 0.7 + Math.random() * 0.5,
    c: i % 3 === 0 ? "#FFB25E" : i % 3 === 1 ? "#7C8CFF" : "#F2F3F5",
    s: 5 + Math.random() * 5,
  }));
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 flex justify-center">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
          animate={{ opacity: 0, x: p.x, y: p.y, rotate: p.r, scale: 0.6 }}
          transition={{ duration: p.d, ease: "easeOut" }}
          className="absolute rounded-[2px]"
          style={{ width: p.s, height: p.s, background: p.c }}
        />
      ))}
    </div>
  );
}

/* --------------------------- Sub-screens -------------------------- */

function ItemHeader({ item, ownerName }: { item: Item; ownerName: string }) {
  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-[28px] border border-paper/10 text-5xl"
        style={{
          background: "linear-gradient(145deg, #232a38, #12161f 65%)",
          boxShadow: "inset 0 1px 0 rgba(242,243,245,0.1), 0 24px 50px -24px rgba(124,140,255,0.45)",
        }}
      >
        <span role="img" aria-label={item.category}>{item.emoji}</span>
        <div className="absolute -bottom-2 -right-2 w-10">
          <StickerVisual seed={item.stickerId} className="w-full" />
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5 }}>
        <p className="mt-6 text-[15px] text-mist">You found</p>
        <h1 className="display mt-1 text-4xl">
          {ownerName}'s {item.name}
        </h1>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mist">{item.stickerId}</p>
      </motion.div>
    </div>
  );
}

function BigAction({
  icon: Icon,
  title,
  sub,
  tone = "default",
  onClick,
  delay = 0,
}: {
  icon: typeof Bell;
  title: string;
  sub: string;
  tone?: "default" | "primary";
  onClick: () => void;
  delay?: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors",
        tone === "primary"
          ? "border-beacon/30 bg-beacon text-ink-0 shadow-[0_0_40px_-12px_rgba(255,178,94,0.55)]"
          : "glass hover:bg-ink-3/60"
      )}
    >
      <span
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
          tone === "primary" ? "bg-ink-0/12 text-ink-0" : "bg-signal/12 text-signal"
        )}
      >
        <Icon size={19} strokeWidth={1.8} />
      </span>
      <span>
        <span className={cn("block text-[15px] font-semibold", tone === "primary" ? "text-ink-0" : "text-paper")}>{title}</span>
        <span className={cn("block text-[12px]", tone === "primary" ? "text-ink-0/70" : "text-mist")}>{sub}</span>
      </span>
    </motion.button>
  );
}

function ChatView({ item, onBack }: { item: Item; onBack: () => void }) {
  const [messages, setMessages] = useState<Array<{ from: "finder" | "owner"; text: string }>>([]);
  const [draft, setDraft] = useState("");
  const [ownerTyping, setOwnerTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const replied = useRef(false);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, ownerTyping]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "finder", text }]);
    setDraft("");
    if (!replied.current) {
      replied.current = true;
      setTimeout(() => setOwnerTyping(true), 900);
      setTimeout(() => {
        setOwnerTyping(false);
        setMessages((m) => [
          ...m,
          { from: "owner", text: "Thank you so much for reaching out! I can come pick it up — where works for you?" },
        ]);
      }, 2600);
    }
  };

  const suggestions = [
    "I found your item — where should I leave it?",
    "I'll hand it to the staff here.",
    "I can wait 10 minutes if you're close.",
  ];

  return (
    <motion.div
      key="chat"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-[100dvh] flex-col"
    >
      <header className="flex items-center gap-3 border-b border-paper/8 px-4 py-3">
        <button onClick={onBack} aria-label="Back" className="rounded-full p-2 text-mist hover:text-paper">
          <ArrowLeft size={19} />
        </button>
        <div className="flex-1">
          <p className="text-sm font-medium">Owner of the {item.name.toLowerCase()}</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-mist">Anonymous relay · encrypted</p>
        </div>
        <Badge tone="signal">You stay anonymous</Badge>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-5">
        <div className="mx-auto max-w-[85%] rounded-2xl border border-paper/8 bg-ink-1/70 px-4 py-3 text-center">
          <p className="text-[12px] leading-relaxed text-mist">
            Messages pass through Back2Me. Neither of you sees the other's name, number or email.
          </p>
        </div>
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={m.from === "finder" ? "flex justify-end" : "flex justify-start"}
          >
            <p
              className={
                m.from === "finder"
                  ? "max-w-[80%] rounded-2xl rounded-br-md bg-paper px-4 py-2.5 text-[14px] leading-snug text-ink-0"
                  : "max-w-[80%] rounded-2xl rounded-bl-md bg-signal/15 px-4 py-2.5 text-[14px] leading-snug text-paper"
              }
            >
              {m.text}
            </p>
          </motion.div>
        ))}
        {ownerTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <span className="flex gap-1 rounded-2xl rounded-bl-md bg-signal/15 px-4 py-3">
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="h-1.5 w-1.5 rounded-full bg-signal"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1, delay: d * 0.18 }}
                />
              ))}
            </span>
          </motion.div>
        )}
        <div ref={endRef} />
      </div>

      {messages.length === 0 && (
        <div className="flex gap-2 overflow-x-auto px-4 pb-3">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setDraft(s)}
              className="shrink-0 rounded-full border border-paper/10 bg-ink-1 px-3.5 py-2 text-[12px] text-mist transition-colors hover:text-paper"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 border-t border-paper/8 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Write a message…"
          aria-label="Message"
          className="h-11 flex-1 rounded-full border border-paper/8 bg-ink-1 px-4 text-sm text-paper placeholder:text-mist/60 focus:border-signal/50 focus:outline-none"
        />
        <Button variant="signal" className="h-11 w-11 shrink-0 px-0" onClick={send} aria-label="Send message">
          <Send size={17} />
        </Button>
      </div>
    </motion.div>
  );
}

function LocationSheet({ onClose, onShared }: { onClose: () => void; onShared: () => void }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 bg-ink-0/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 340, damping: 34 }}
        className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[440px] rounded-t-[28px] border border-b-0 border-paper/10 bg-ink-1 p-6 pb-[max(24px,env(safe-area-inset-bottom))]"
        role="dialog"
        aria-label="Share location"
      >
        <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-paper/15" />
        <div className="flex items-start justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal/12 text-signal">
            <MapPin size={19} strokeWidth={1.8} />
          </span>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-1.5 text-mist hover:text-paper">
            <X size={18} />
          </button>
        </div>
        <h2 className="display mt-4 text-2xl">Share your location once?</h2>
        <p className="mt-2 text-sm leading-relaxed text-mist">
          The owner receives a single snapshot of where the item is right now — not a live track, and never your
          identity. You can simply describe the spot in a message instead.
        </p>
        <div className="mt-5 rounded-2xl border border-paper/8 bg-ink-0 p-4 font-mono text-[11px] uppercase tracking-[0.12em] text-mist">
          <p>Approx · Café Solstice area</p>
          <p className="mt-1 text-paper">26.5108°N 93.9701°E</p>
        </div>
        <div className="mt-5 flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={onClose}>
            Not now
          </Button>
          <Button variant="signal" className="flex-1" onClick={onShared}>
            Share once
          </Button>
        </div>
      </motion.div>
    </>
  );
}

/* --------------------------- Main page ---------------------------- */

export default function FinderPage() {
  const { stickerId } = useParams();
  const item = items.find((i) => i.stickerId === stickerId) ?? items[0];
  const isDemo = !items.some((i) => i.stickerId === stickerId);
  const ownerName = "Ana";

  const [view, setView] = useState<View>("home");
  const [notified, setNotified] = useState(false);
  const [locationShared, setLocationShared] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const notify = () => {
    setNotified(true);
    setView("done");
  };

  return (
    <div className="relative min-h-[100dvh] bg-ink-0">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-0 h-[420px] w-[560px] -translate-x-1/2 rounded-full opacity-[0.1] blur-[110px]"
        style={{ background: `radial-gradient(circle, ${view === "done" ? "#FFB25E" : "#7C8CFF"}, transparent 70%)` }}
      />

      <div className="relative mx-auto flex min-h-[100dvh] max-w-[440px] flex-col">
        <AnimatePresence mode="wait">
          {view === "chat" ? (
            <ChatView key="chat" item={item} onBack={() => setView(notified ? "done" : "home")} />
          ) : (
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col px-5 pb-8 pt-8"
            >
              {/* Header */}
              <header className="flex items-center justify-between">
                <p className="eyebrow">Back2Me · Found item</p>
                {item.status === "lost" && <Badge tone="alert">Owner marked lost</Badge>}
              </header>

              {view === "home" && (
                <div className="flex flex-1 flex-col justify-center py-10">
                  <ItemHeader item={item} ownerName={ownerName} />

                  {isDemo && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="mx-auto mt-4 rounded-full border border-paper/8 bg-ink-1 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-mist"
                    >
                      Demo scan · this is what finders see
                    </motion.p>
                  )}

                  {item.reward && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.45 }}
                      className="mt-8 flex items-center gap-3 rounded-2xl border border-beacon/25 bg-beacon/10 p-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-beacon/15 text-beacon">
                        <Gift size={17} strokeWidth={1.8} />
                      </span>
                      <p className="text-[13px] leading-snug text-paper">
                        <span className="font-semibold text-beacon">₹{item.reward} reward</span> offered by the owner
                        for this item's safe return.
                      </p>
                    </motion.div>
                  )}

                  <div className="mt-8 space-y-3">
                    <BigAction icon={Bell} title="Notify the owner" sub="One tap. They'll know instantly." tone="primary" onClick={notify} delay={0.35} />
                    <BigAction icon={MessageCircle} title="Send a message" sub="Chat anonymously through the relay" onClick={() => setView("chat")} delay={0.45} />
                    <BigAction
                      icon={locationShared ? Check : MapPin}
                      title={locationShared ? "Location shared" : "Share my location"}
                      sub={locationShared ? "The owner can see where it is" : "One snapshot, only if you choose"}
                      onClick={() => !locationShared && setSheetOpen(true)}
                      delay={0.55}
                    />
                  </div>
                </div>
              )}

              {view === "done" && (
                <div className="relative flex flex-1 flex-col items-center justify-center py-10 text-center">
                  <PixelConfetti />
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="glow-beacon flex h-20 w-20 items-center justify-center rounded-[26px] bg-beacon text-ink-0"
                  >
                    <Check size={34} strokeWidth={2.4} />
                  </motion.span>
                  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <h1 className="display mt-8 text-4xl">The owner knows.</h1>
                    <p className="mx-auto mt-3 max-w-[280px] text-sm leading-relaxed text-mist">
                      {ownerName} just got an alert with the scan time and area. Thank you for being a good human.
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="mt-9 w-full space-y-3"
                  >
                    <BigAction icon={MessageCircle} title="Tell them where it is" sub="e.g. 'Left it with the barista'" onClick={() => setView("chat")} />
                    <BigAction
                      icon={locationShared ? Check : MapPin}
                      title={locationShared ? "Location shared" : "Share my location"}
                      sub={locationShared ? "The owner can see where it is" : "One snapshot, only if you choose"}
                      onClick={() => !locationShared && setSheetOpen(true)}
                    />
                  </motion.div>
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-8 text-[12px] text-mist">
                    If you can, leave the item somewhere safe — a counter, a front desk — and mention it in a message.
                  </motion.p>
                </div>
              )}

              {/* Footer */}
              <footer className="mt-auto flex flex-col items-center gap-3 pt-8">
                <div className="flex items-center gap-2 text-mist">
                  <ShieldCheck size={13} strokeWidth={1.8} />
                  <p className="text-[11px]">Your identity stays anonymous. Always.</p>
                </div>
                <div className="flex items-center gap-4">
                  <Link to="/" aria-label="Back2Me home">
                    <Logo className="text-sm opacity-60 transition-opacity hover:opacity-100" />
                  </Link>
                  <span className="h-3 w-px bg-paper/10" />
                  <Link to="/faq" className="text-[11px] text-mist transition-colors hover:text-paper">
                    Privacy
                  </Link>
                </div>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {sheetOpen && (
            <LocationSheet
              onClose={() => setSheetOpen(false)}
              onShared={() => {
                setLocationShared(true);
                setSheetOpen(false);
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Decorative corner pattern */}
      <div aria-hidden="true" className="pointer-events-none fixed bottom-4 right-4 opacity-[0.06]">
        <QRPattern seed={item.stickerId} size={90} className="text-paper" />
      </div>
    </div>
  );
}
