import { motion } from "framer-motion";
import { Icon } from "./ui/Icon";
import { Sparkline } from "./ui/Sparkline";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface StatCardProps {
  icon: string;
  label: string;
  value: ReactNode;
  delta?: number;
  deltaLabel?: string;
  spark?: number[];
  accent?: string;
  index?: number;
  footer?: ReactNode;
}

export function StatCard({
  icon,
  label,
  value,
  delta,
  deltaLabel,
  spark,
  accent = "#34D399",
  index = 0,
  footer,
}: StatCardProps) {
  const up = (delta ?? 0) >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="card group relative overflow-hidden p-5"
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: accent }}
      />
      <div className="flex items-start justify-between">
        <div
          className="grid h-10 w-10 place-items-center rounded-xl border border-line"
          style={{ backgroundColor: `${accent}14`, color: accent }}
        >
          <Icon name={icon} className="h-5 w-5" />
        </div>
        {delta !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-[11px] font-bold",
              up ? "bg-state-success/10 text-state-success" : "bg-state-danger/10 text-state-danger",
            )}
          >
            <Icon name={up ? "TrendingUp" : "TrendingDown"} className="h-3 w-3" />
            {up ? "+" : ""}
            {delta}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="label">{label}</div>
        <div className="mt-1 text-[26px] font-extrabold tracking-tight text-ink">{value}</div>
        {deltaLabel && <div className="mt-0.5 text-xs text-ink-faint">{deltaLabel}</div>}
      </div>
      {spark && (
        <div className="mt-3 -mb-1">
          <Sparkline data={spark} width={220} height={38} color={accent} />
        </div>
      )}
      {footer}
    </motion.div>
  );
}
