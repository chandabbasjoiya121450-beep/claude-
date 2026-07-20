import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Icon } from "./ui/Icon";

export function PageHeader({
  icon,
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  icon?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div className="flex items-start gap-4">
        {icon && (
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line bg-emerald-primary/10 text-emerald-accent">
            <Icon name={icon} className="h-6 w-6" />
          </div>
        )}
        <div>
          {eyebrow && (
            <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-accent">{eyebrow}</div>
          )}
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">{title}</h1>
          {subtitle && <p className="mt-1 max-w-2xl text-sm text-ink-soft">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </motion.div>
  );
}

export function SectionTitle({ title, hint, icon }: { title: string; hint?: string; icon?: string }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      {icon && <Icon name={icon} className="h-4 w-4 text-emerald-accent" />}
      <h2 className="text-base font-bold text-ink">{title}</h2>
      {hint && <span className="text-xs text-ink-faint">· {hint}</span>}
    </div>
  );
}
