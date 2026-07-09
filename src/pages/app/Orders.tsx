import { Link } from "react-router-dom";
import { Check, Package } from "lucide-react";
import { Badge, Button, GlassCard } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { orders } from "../../data/mock";
import { cn, inr } from "../../lib/utils";

const stages = ["paid", "printed", "shipped", "delivered"] as const;
const stageLabels: Record<string, string> = { paid: "Paid", printed: "Printed", shipped: "Shipped", delivered: "Delivered" };

export default function Orders() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow="Orders"
        title="Your sticker packs"
        sub="Track each pack from studio to doorstep. Delivered packs are ready to register."
        action={<Link to="/shop"><Button variant="secondary"><Package size={15} /> Order more</Button></Link>}
      />

      <div className="space-y-4">
        {orders.map((o, i) => {
          const currentStage = stages.indexOf(o.status);
          return (
            <Reveal key={o.id} delay={i * 0.06}>
              <GlassCard>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 font-medium">
                      Order <span className="font-mono text-sm text-mist">{o.id}</span>
                      <Badge tone={o.status === "delivered" ? "verify" : "signal"}>{stageLabels[o.status]}</Badge>
                    </p>
                    <p className="mt-0.5 text-[13px] text-mist">{o.itemsLabel} · {o.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="display text-xl">{inr(o.total)}</p>
                    {o.status === "delivered" && <Link to="/app/register"><Button size="sm">Register</Button></Link>}
                  </div>
                </div>

                {/* Stepper */}
                <div className="mt-6 flex items-center">
                  {stages.map((stage, si) => {
                    const done = si <= currentStage;
                    return (
                      <div key={stage} className="flex flex-1 items-center last:flex-none">
                        <div className="flex flex-col items-center">
                          <span className={cn("flex h-7 w-7 items-center justify-center rounded-full text-[11px] transition-colors", done ? "bg-verify text-ink-0" : "bg-ink-2 text-mist")}>
                            {done ? <Check size={13} /> : si + 1}
                          </span>
                          <span className={cn("mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em]", done ? "text-paper" : "text-mist")}>{stageLabels[stage]}</span>
                        </div>
                        {si < stages.length - 1 && <div className={cn("mx-2 h-px flex-1", si < currentStage ? "bg-verify" : "bg-paper/10")} />}
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
