import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Package, QrCode, UserPlus } from "lucide-react";
import { Button, GlassCard } from "../../components/ui";
import { Reveal } from "../../components/motion";
import { inr } from "../../lib/utils";

export default function CheckoutSuccess() {
  const { state } = useLocation() as { state?: { orderId?: string; total?: number } };
  const orderId = state?.orderId ?? "#1046";
  const total = state?.total ?? 999;

  const next = [
    { icon: Package, t: "We print & ship", s: "Your pack leaves the studio within 24 hours. 3–5 days to your door." },
    { icon: UserPlus, t: "Create your account", s: "One email, one code — this is where your stickers come alive." },
    { icon: QrCode, t: "Register each sticker", s: "Enter the code, name the item, choose what finders see. A minute each." },
  ];

  return (
    <div className="mx-auto max-w-2xl px-6 pt-36 pb-10 text-center">
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="glow-beacon mx-auto flex h-20 w-20 items-center justify-center rounded-[26px] bg-beacon text-ink-0"
      >
        <Check size={34} strokeWidth={2.4} />
      </motion.span>

      <Reveal delay={0.15}>
        <h1 className="display mt-8 text-5xl">Order confirmed.</h1>
        <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.16em] text-mist">
          Order <span className="text-paper">{orderId}</span> · {inr(total)} · confirmation sent to your email
        </p>
      </Reveal>

      <Reveal delay={0.25} className="mt-12 text-left">
        <GlassCard className="divide-y divide-paper/8 p-0">
          {next.map((n, i) => (
            <div key={n.t} className="flex items-start gap-4 p-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal/12 text-signal">
                <n.icon size={17} strokeWidth={1.7} />
              </span>
              <div>
                <p className="font-medium">
                  <span className="mr-2 font-mono text-[11px] text-mist">0{i + 1}</span>
                  {n.t}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-mist">{n.s}</p>
              </div>
            </div>
          ))}
        </GlassCard>
      </Reveal>

      <Reveal delay={0.35} className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/app/register">
          <Button size="lg">
            Create account & activate <ArrowRight size={16} />
          </Button>
        </Link>
        <Link to="/">
          <Button variant="secondary" size="lg">Back to home</Button>
        </Link>
      </Reveal>
    </div>
  );
}
