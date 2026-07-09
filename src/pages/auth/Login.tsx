import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, KeyRound, Mail } from "lucide-react";
import { Button, Eyebrow, GlassCard, Input, Logo } from "../../components/ui";

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-6 pt-28 pb-10">
      <div className="mb-8 text-center">
        <Logo className="text-2xl" />
        <h1 className="display mt-6 text-4xl">Welcome back</h1>
        <p className="mt-2 text-sm text-mist">No passwords to lose. Fitting, for us.</p>
      </div>

      <GlassCard className="p-8">
        <AnimatePresence mode="wait">
          {step === "email" ? (
            <motion.div key="email" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-signal/12 text-signal"><Mail size={18} /></div>
              <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ana@example.com" autoComplete="email" />
              <Button className="mt-5 w-full" size="lg" disabled={!email.includes("@")} onClick={() => setStep("code")}>
                Send sign-in code <ArrowRight size={15} />
              </Button>
            </motion.div>
          ) : (
            <motion.div key="code" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-beacon/12 text-beacon"><KeyRound size={18} /></div>
              <p className="text-sm text-mist">We sent a 6-digit code to <span className="text-paper">{email || "your email"}</span>. (Demo: any code works.)</p>
              <div className="mt-4">
                <Input label="Sign-in code" placeholder="000000" inputMode="numeric" className="text-center font-mono tracking-[0.4em]" />
              </div>
              <Button className="mt-5 w-full" size="lg" onClick={() => navigate("/app")}>Sign in</Button>
              <button onClick={() => setStep("email")} className="mt-3 w-full text-center text-[12px] text-mist hover:text-paper">Use a different email</button>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      <p className="mt-6 text-center text-[13px] text-mist">
        New here? <Link to="/shop" className="text-signal hover:text-paper">Get a pack</Link> — accounts are created at activation.
      </p>
    </div>
  );
}
