import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ExternalLink, ScanLine } from "lucide-react";
import { Button, Eyebrow, GlassCard, Input, StickerVisual } from "../../components/ui";
import { cn } from "../../lib/utils";

const categories = [
  { emoji: "🎧", label: "Earbuds" },
  { emoji: "💻", label: "Laptop" },
  { emoji: "👛", label: "Wallet" },
  { emoji: "🔑", label: "Keys" },
  { emoji: "🥤", label: "Bottle" },
  { emoji: "📷", label: "Camera" },
  { emoji: "🧳", label: "Luggage" },
  { emoji: "⛑️", label: "Helmet" },
];

const steps = ["Enter code", "Item details", "Done"];

export default function Register() {
  const [step, setStep] = useState(0);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const codeValid = code.replace(/[^A-Za-z0-9]/g, "").length >= 10;
  const canContinue = step === 0 ? codeValid : step === 1 ? name.trim() && category : true;

  const genCode = () => setCode("B2M-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase());

  return (
    <div className="mx-auto max-w-lg pt-4">
      <div className="mb-8 text-center">
        <Eyebrow className="justify-center">Register a sticker</Eyebrow>
        <h1 className="display mt-3 text-3xl sm:text-4xl">Bring it to life</h1>
      </div>

      {/* Stepper */}
      <div className="mb-8 flex items-center justify-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={cn("flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] transition-colors", i < step ? "bg-verify text-ink-0" : i === step ? "bg-signal text-ink-0" : "bg-ink-2 text-mist")}>
              {i < step ? <Check size={13} /> : i + 1}
            </div>
            {i < steps.length - 1 && <div className={cn("h-px w-8 transition-colors", i < step ? "bg-verify" : "bg-paper/10")} />}
          </div>
        ))}
      </div>

      <GlassCard className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-signal/12 text-signal"><ScanLine size={20} /></div>
              <p className="text-center text-sm text-mist">Enter the code printed on your sticker, or scan it with your camera.</p>
              <div className="mt-6">
                <Input label="Sticker code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="B2M-XXXX-XXXX" className="text-center font-mono tracking-[0.2em]" />
              </div>
              <button onClick={genCode} className="mt-3 w-full text-center text-[12px] text-mist hover:text-paper">
                Don't have one handy? Use a demo code
              </button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <Input label="What is it?" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. MacBook Air, House keys" />
              <p className="mb-2 mt-5 text-[13px] font-medium text-mist">Category</p>
              <div className="grid grid-cols-4 gap-2">
                {categories.map((c) => (
                  <button
                    key={c.label}
                    onClick={() => setCategory(c.label)}
                    className={cn("flex flex-col items-center gap-1 rounded-xl border py-3 text-[11px] transition-colors", category === c.label ? "border-signal/50 bg-signal/10 text-paper" : "border-paper/8 text-mist hover:border-paper/15")}
                  >
                    <span className="text-lg" role="img" aria-hidden>{c.emoji}</span>
                    {c.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <motion.div initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-verify text-ink-0">
                <Check size={30} strokeWidth={2.4} />
              </motion.div>
              <h2 className="display mt-6 text-2xl">{name || "Your item"} is protected</h2>
              <p className="mt-2 text-sm text-mist">If it's ever lost, any phone that scans it will bring it home to you.</p>
              <div className="mx-auto mt-6 w-32"><StickerVisual seed={code || "B2M-DEMO"} label="Scan to return" /></div>
              <Link to={`/f/${code || "B2M-7F4K-2Q9X"}`} target="_blank" className="mt-5 inline-flex items-center gap-2 text-[13px] text-signal hover:text-paper">
                <ExternalLink size={14} /> Test the scan yourself
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex gap-3">
          {step > 0 && step < 2 && (
            <Button variant="secondary" className="flex-1" onClick={() => setStep(step - 1)}>Back</Button>
          )}
          {step < 2 ? (
            <Button className="flex-1" disabled={!canContinue} onClick={() => setStep(step + 1)}>
              {step === 1 ? "Register" : "Continue"} <ArrowRight size={15} />
            </Button>
          ) : (
            <div className="flex flex-1 gap-3">
              <Link to="/app/items" className="flex-1"><Button variant="secondary" className="w-full">View items</Button></Link>
              <Button className="flex-1" onClick={() => { setStep(0); setCode(""); setName(""); setCategory(null); }}>Register another</Button>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
