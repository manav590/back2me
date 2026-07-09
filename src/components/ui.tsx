import { forwardRef, useMemo, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

/* ----------------------------- Button ----------------------------- */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "signal";
  size?: "sm" | "md" | "lg";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 rounded-full select-none disabled:opacity-40 disabled:pointer-events-none active:scale-[0.97] whitespace-nowrap";
    const variants = {
      primary: "bg-beacon text-ink-0 hover:brightness-110 shadow-[0_0_32px_-8px_rgba(255,178,94,0.5)]",
      signal: "bg-signal text-ink-0 hover:brightness-110 shadow-[0_0_32px_-8px_rgba(124,140,255,0.5)]",
      secondary: "glass text-paper hover:bg-ink-3/70",
      ghost: "text-mist hover:text-paper hover:bg-ink-2/60",
      danger: "bg-alert/15 text-alert border border-alert/30 hover:bg-alert/25",
    };
    const sizes = {
      sm: "text-[13px] px-4 h-9",
      md: "text-sm px-6 h-11",
      lg: "text-[15px] px-8 h-[52px]",
    };
    return (
      <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

/* ---------------------------- GlassCard --------------------------- */

export function GlassCard({
  children,
  className,
  glow,
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  glow?: "signal" | "beacon";
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass p-6",
        glow === "signal" && "glow-signal",
        glow === "beacon" && "glow-beacon",
        hover && "qr-grid-hover transition-all duration-300 hover:-translate-y-1 hover:border-paper/15",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ------------------------------ Badge ----------------------------- */

const badgeTones = {
  signal: "bg-signal/12 text-signal border-signal/25",
  beacon: "bg-beacon/12 text-beacon border-beacon/25",
  verify: "bg-verify/12 text-verify border-verify/25",
  alert: "bg-alert/12 text-alert border-alert/25",
  mist: "bg-mist/10 text-mist border-mist/20",
} as const;

export function Badge({
  tone = "mist",
  children,
  className,
}: {
  tone?: keyof typeof badgeTones;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]",
        badgeTones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function StatusPip({ status }: { status: "protected" | "lost" | "unregistered" }) {
  const map = {
    protected: { tone: "verify" as const, label: "Protected" },
    lost: { tone: "alert" as const, label: "Lost mode" },
    unregistered: { tone: "mist" as const, label: "Unregistered" },
  };
  const { tone, label } = map[status];
  return (
    <Badge tone={tone}>
      <span className={cn("h-1.5 w-1.5 rounded-full", tone === "verify" ? "bg-verify" : tone === "alert" ? "bg-alert animate-pulse" : "bg-mist")} />
      {label}
    </Badge>
  );
}

/* ----------------------------- Eyebrow ---------------------------- */

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("eyebrow", className)}>{children}</span>;
}

/* ------------------------------ Input ----------------------------- */

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label?: string };

export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, className, id, ...props }, ref) => {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <label className="block text-left" htmlFor={inputId}>
      {label && <span className="mb-1.5 block text-[13px] font-medium text-mist">{label}</span>}
      <input
        ref={ref}
        id={inputId}
        className={cn(
          "h-11 w-full rounded-xl border border-paper/8 bg-ink-1 px-4 text-sm text-paper placeholder:text-mist/60",
          "focus:border-signal/50 focus:outline-none transition-colors",
          className
        )}
        {...props}
      />
    </label>
  );
});
Input.displayName = "Input";

/* ------------------------------ Toggle ---------------------------- */

export function Toggle({
  checked,
  onChange,
  danger = false,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  danger?: boolean;
  label?: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 rounded-full transition-colors duration-300",
        checked ? (danger ? "bg-alert" : "bg-verify") : "bg-ink-3"
      )}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className={cn("absolute top-1 h-5 w-5 rounded-full bg-paper", checked ? "left-6" : "left-1")}
      />
    </button>
  );
}

/* ------------------------------- Stat ----------------------------- */

export function Stat({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: "signal" | "beacon" | "verify" | "alert" }) {
  return (
    <GlassCard className="p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist">{label}</p>
      <p className={cn("display mt-2 text-4xl", tone === "beacon" && "text-beacon", tone === "signal" && "text-signal", tone === "alert" && "text-alert", tone === "verify" && "text-verify")}>
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-mist">{hint}</p>}
    </GlassCard>
  );
}

/* ---------------------------- EmptyState -------------------------- */

export function EmptyState({ glyph, title, hint }: { glyph: ReactNode; title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="text-mist">{glyph}</div>
      <p className="text-sm font-medium text-paper">{title}</p>
      {hint && <p className="max-w-xs text-[13px] text-mist">{hint}</p>}
    </div>
  );
}

/* ------------------------- QR code renderer ----------------------- */
/* Deterministic decorative QR pattern derived from the sticker id.   */

function hashString(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function QRPattern({
  seed,
  size = 160,
  fg = "currentColor",
  className,
}: {
  seed: string;
  size?: number;
  fg?: string;
  className?: string;
}) {
  const N = 21;
  const cells = useMemo(() => {
    let h = hashString(seed);
    const rand = () => {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h >>>= 0;
      return h / 4294967295;
    };
    const grid: boolean[][] = Array.from({ length: N }, () => Array.from({ length: N }, () => rand() > 0.52));
    const clear = (r: number, c: number, s: number) => {
      for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) if (grid[r + i]) grid[r + i][c + j] = false;
    };
    clear(0, 0, 8); clear(0, N - 8, 8); clear(N - 8, 0, 8);
    return grid;
  }, [seed]);

  const cell = size / N;
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x * cell} y={y * cell} width={cell * 7} height={cell * 7} rx={cell * 1.6} fill="none" stroke={fg} strokeWidth={cell} />
      <rect x={(x + 2) * cell} y={(y + 2) * cell} width={cell * 3} height={cell * 3} rx={cell * 0.8} fill={fg} />
    </g>
  );

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className={className} aria-hidden="true">
      {cells.map((row, r) =>
        row.map((on, c) =>
          on ? <rect key={`${r}-${c}`} x={c * cell + cell * 0.12} y={r * cell + cell * 0.12} width={cell * 0.76} height={cell * 0.76} rx={cell * 0.2} fill={fg} /> : null
        )
      )}
      {finder(0, 0)}
      {finder(14, 0)}
      {finder(0, 14)}
    </svg>
  );
}

/* ---------------------- Flat sticker visual ------------------------ */

export function StickerVisual({
  seed,
  tint = "#7C8CFF",
  className,
  label,
}: {
  seed: string;
  tint?: string;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn("relative flex aspect-square items-center justify-center rounded-[22%] p-[14%]", className)}
      style={{
        background: `linear-gradient(145deg, #1a2030, #0e1117 60%)`,
        boxShadow: `inset 0 1px 0 rgba(242,243,245,0.09), 0 24px 60px -24px ${tint}66, 0 2px 8px rgba(0,0,0,0.5)`,
        border: "1px solid rgba(242,243,245,0.09)",
      }}
    >
      <QRPattern seed={seed} fg="#F2F3F5" className="h-full w-full" />
      {label && (
        <span className="absolute bottom-[6%] font-mono text-[8px] uppercase tracking-[0.2em] text-mist">{label}</span>
      )}
      <span className="absolute left-[8%] top-[7%] font-mono text-[9px] font-medium tracking-[0.1em]" style={{ color: tint }}>
        B2M
      </span>
    </div>
  );
}

/* ----------------------------- Logo ------------------------------- */

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("display inline-flex items-baseline gap-[2px] text-xl tracking-tight text-paper", className)}>
      Back
      <svg viewBox="0 0 24 24" className="h-[0.72em] w-[0.72em] translate-y-[0.04em]" aria-hidden="true">
        <rect x="1" y="1" width="14" height="14" rx="3.5" fill="none" stroke="#7C8CFF" strokeWidth="3" />
        <rect x="6.5" y="6.5" width="3.5" height="3.5" rx="1" fill="#FFB25E" />
        <rect x="18" y="1" width="5.5" height="5.5" rx="1.5" fill="#7C8CFF" />
        <rect x="1" y="18" width="5.5" height="5.5" rx="1.5" fill="#7C8CFF" />
        <rect x="18" y="18" width="5.5" height="5.5" rx="1.5" fill="#FFB25E" />
      </svg>
      Me
    </span>
  );
}
