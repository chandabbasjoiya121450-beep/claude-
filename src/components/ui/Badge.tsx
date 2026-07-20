import type { ReactNode } from "react";
import { cn, competitionColor } from "@/lib/utils";
import type { Competition } from "@/lib/data";

export function CompetitionBadge({ level }: { level: Competition }) {
  const color = competitionColor(level);
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
      style={{ color, backgroundColor: `${color}1a`, border: `1px solid ${color}33` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      {level}
    </span>
  );
}

export function Pill({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "emerald" | "warning" | "danger";
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: "text-ink-soft border-line bg-white/[0.03]",
    emerald: "text-emerald-accent border-emerald-primary/25 bg-emerald-primary/10",
    warning: "text-state-warning border-state-warning/25 bg-state-warning/10",
    danger: "text-state-danger border-state-danger/25 bg-state-danger/10",
  };
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold", tones[tone], className)}>
      {children}
    </span>
  );
}
