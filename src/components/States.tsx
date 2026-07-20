import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Icon } from "./ui/Icon";

export function EmptyState({
  icon = "Ghost",
  title,
  message,
  action,
}: {
  icon?: string;
  title: string;
  message: string;
  action?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card flex flex-col items-center justify-center gap-3 px-6 py-16 text-center"
    >
      <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-line bg-emerald-primary/10 text-emerald-accent">
        <Icon name={icon} className="h-8 w-8" />
        <span className="absolute inset-0 rounded-2xl border border-emerald-primary/20 animate-pulse-ring" />
      </div>
      <h3 className="mt-1 text-lg font-bold text-ink">{title}</h3>
      <p className="max-w-sm text-sm text-ink-soft">{message}</p>
      {action && <div className="mt-2">{action}</div>}
    </motion.div>
  );
}

export function SkeletonCard() {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <div className="skeleton h-12 w-12 rounded-2xl" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-3.5 w-2/3 rounded-full" />
          <div className="skeleton h-3 w-1/3 rounded-full" />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-12 rounded-xl" />
        ))}
      </div>
      <div className="mt-5 flex gap-2">
        <div className="skeleton h-9 flex-1 rounded-xl" />
        <div className="skeleton h-9 w-9 rounded-xl" />
        <div className="skeleton h-9 w-9 rounded-xl" />
      </div>
    </div>
  );
}
