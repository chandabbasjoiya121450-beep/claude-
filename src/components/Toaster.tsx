import { AnimatePresence, motion } from "framer-motion";
import { useApp, type ToastKind } from "@/store";
import { Icon } from "./ui/Icon";

const CONFIG: Record<ToastKind, { icon: string; color: string }> = {
  success: { icon: "CheckCircle2", color: "#22C55E" },
  error: { icon: "XCircle", color: "#EF4444" },
  warning: { icon: "AlertCircle", color: "#F59E0B" },
  info: { icon: "Info", color: "#34D399" },
};

export function Toaster() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[120] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2.5">
      <AnimatePresence>
        {toasts.map((t) => {
          const cfg = CONFIG[t.kind];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="glass-strong pointer-events-auto flex items-start gap-3 overflow-hidden rounded-2xl p-3.5 shadow-card"
            >
              <div
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                style={{ backgroundColor: `${cfg.color}1f`, color: cfg.color }}
              >
                <Icon name={cfg.icon} className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="text-sm font-semibold text-ink">{t.title}</div>
                {t.message && <div className="mt-0.5 truncate text-xs text-ink-soft">{t.message}</div>}
              </div>
              <button onClick={() => dismissToast(t.id)} className="rounded-lg p-1 text-ink-faint hover:bg-bg-hover hover:text-ink">
                <Icon name="X" className="h-4 w-4" />
              </button>
              <motion.div
                className="absolute bottom-0 left-0 h-0.5"
                style={{ backgroundColor: cfg.color }}
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 4.2, ease: "linear" }}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
