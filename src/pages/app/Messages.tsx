import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Send, ShieldCheck } from "lucide-react";
import { Badge, Button, EmptyState, GlassCard } from "../../components/ui";
import { Reveal } from "../../components/motion";
import { threads as seedThreads, type Message } from "../../data/mock";
import { cn } from "../../lib/utils";

export default function Messages() {
  const { threadId } = useParams();
  const navigate = useNavigate();
  const [threads, setThreads] = useState(seedThreads);
  const active = threads.find((t) => t.id === threadId) ?? (threadId ? undefined : threads[0]);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [active?.messages.length]);

  const send = () => {
    const text = draft.trim();
    if (!text || !active) return;
    const msg: Message = { id: `m${Date.now()}`, from: "owner", text, time: "now" };
    setThreads((ts) => ts.map((t) => (t.id === active.id ? { ...t, messages: [...t.messages, msg], preview: text, unread: false } : t)));
    setDraft("");
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <p className="eyebrow">Anonymous messages</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">Conversations with finders</h1>
        <p className="mt-2 text-sm text-mist">Every thread runs through the Back2Me relay. Your name, number and email are never shared.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
        {/* Inbox list */}
        <Reveal className={cn(active && "hidden lg:block")}>
          <GlassCard className="p-2">
            {threads.length === 0 ? (
              <EmptyState glyph={<ShieldCheck size={26} strokeWidth={1.4} />} title="No messages" hint="That's a good sign — nothing's been found." />
            ) : (
              <ul className="space-y-1">
                {threads.map((t) => (
                  <li key={t.id}>
                    <button
                      onClick={() => navigate(`/app/messages/${t.id}`)}
                      className={cn("flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors", active?.id === t.id ? "bg-ink-2" : "hover:bg-ink-2/50")}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink-1 text-xl" role="img" aria-hidden>{t.emoji}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="truncate text-[13px] font-medium">{t.itemName}</p>
                          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-mist">{t.time}</span>
                        </div>
                        <p className="truncate text-[12px] text-mist">{t.preview}</p>
                      </div>
                      {t.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-signal" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </GlassCard>
        </Reveal>

        {/* Thread */}
        <Reveal delay={0.05} className={cn(!active && "hidden lg:block")}>
          <GlassCard className="flex h-[560px] flex-col p-0">
            {active ? (
              <>
                <div className="flex items-center gap-3 border-b border-paper/8 px-5 py-4">
                  <button onClick={() => navigate("/app/messages")} className="rounded-full p-1.5 text-mist hover:text-paper lg:hidden" aria-label="Back to inbox"><ArrowLeft size={18} /></button>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-1 text-lg" role="img" aria-hidden>{active.emoji}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Finder of your {active.itemName.toLowerCase()}</p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-mist">Anonymous · encrypted relay</p>
                  </div>
                  <Badge tone="signal">Private</Badge>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
                  {active.messages.map((m) => (
                    <div key={m.id} className={m.from === "owner" ? "flex justify-end" : "flex justify-start"}>
                      <div className={m.from === "owner" ? "max-w-[75%]" : "max-w-[75%]"}>
                        <p className={m.from === "owner" ? "rounded-2xl rounded-br-md bg-paper px-4 py-2.5 text-[14px] leading-snug text-ink-0" : "rounded-2xl rounded-bl-md bg-signal/15 px-4 py-2.5 text-[14px] leading-snug text-paper"}>
                          {m.text}
                        </p>
                        <p className={cn("mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-mist", m.from === "owner" && "text-right")}>{m.time}</p>
                      </div>
                    </div>
                  ))}
                  <div ref={endRef} />
                </div>

                <div className="flex items-center gap-2 border-t border-paper/8 px-4 py-3">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    placeholder="Reply to the finder…"
                    aria-label="Reply"
                    className="h-11 flex-1 rounded-full border border-paper/8 bg-ink-1 px-4 text-sm text-paper placeholder:text-mist/60 focus:border-signal/50 focus:outline-none"
                  />
                  <Button variant="signal" className="h-11 w-11 shrink-0 px-0" onClick={send} aria-label="Send"><Send size={17} /></Button>
                </div>
              </>
            ) : (
              <EmptyState glyph={<ShieldCheck size={30} strokeWidth={1.4} />} title="Select a conversation" hint="Pick a thread to reply through the relay." />
            )}
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}
