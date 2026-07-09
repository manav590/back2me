import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export default function PhoneMock({ children, className, glow }: { children: ReactNode; className?: string; glow?: "signal" | "beacon" }) {
  return (
    <div
      className={cn(
        "relative mx-auto w-[270px] rounded-[44px] border border-paper/12 bg-ink-1 p-2.5 shadow-2xl sm:w-[290px]",
        glow === "signal" && "glow-signal",
        glow === "beacon" && "glow-beacon",
        className
      )}
    >
      {/* Dynamic island */}
      <div className="absolute left-1/2 top-5 z-10 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-ink-0" />
      <div className="relative aspect-[9/19] overflow-hidden rounded-[36px] bg-ink-0">
        {children}
      </div>
      {/* Side button hint */}
      <div className="absolute -right-[2px] top-24 h-14 w-[3px] rounded-full bg-paper/15" />
    </div>
  );
}
