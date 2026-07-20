import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LOADING_STEPS } from "@/lib/data";
import { Icon } from "./ui/Icon";
import { cn } from "@/lib/utils";

const STEP_ICONS = ["Youtube", "Compass", "Radar", "Globe", "Target", "FileText"];
const STEP_MS = 900;

export function LoadingSequence({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= LOADING_STEPS.length) {
      const t = setTimeout(onDone, 450);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [step, onDone]);

  const progress = Math.min(100, (step / LOADING_STEPS.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-[70vh] flex-col items-center justify-center px-4"
    >
      {/* Scanner orb */}
      <div className="relative mb-10 grid h-32 w-32 place-items-center">
        <span className="absolute inset-0 rounded-full border border-emerald-primary/30 animate-pulse-ring" />
        <span className="absolute inset-2 rounded-full border border-emerald-primary/20 animate-pulse-ring" style={{ animationDelay: "0.4s" }} />
        <motion.div
          className="absolute inset-6 rounded-full border-2 border-transparent border-t-emerald-accent border-r-emerald-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
        <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-gradient shadow-glow-lg">
          <Icon name="Radar" className="h-8 w-8 text-[#04120c]" />
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-xl font-bold text-ink">Analyzing channel</h2>
        <p className="mt-1 text-sm text-ink-soft">StoryScope AI is scanning the ecosystem…</p>
      </div>

      {/* Progress bar */}
      <div className="mt-6 h-1.5 w-full max-w-md overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          className="h-full rounded-full bg-emerald-gradient"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Steps */}
      <div className="mt-8 w-full max-w-md space-y-2.5">
        {LOADING_STEPS.map((label, i) => {
          const done = i < step;
          const current = i === step;
          const pending = i > step;
          return (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: pending ? 0.4 : 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className={cn(
                "flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors",
                current ? "border-emerald-primary/40 bg-emerald-primary/10" : "border-line bg-black/20",
              )}
            >
              <div
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors",
                  done ? "bg-emerald-primary/20 text-emerald-accent" : current ? "bg-emerald-primary/15 text-emerald-accent" : "bg-white/[0.04] text-ink-faint",
                )}
              >
                <AnimatePresence mode="wait">
                  {done ? (
                    <motion.span key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 20 }}>
                      <Icon name="Check" className="h-4 w-4" strokeWidth={3} />
                    </motion.span>
                  ) : current ? (
                    <motion.span key="load" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                      <Icon name="Loader2" className="h-4 w-4" />
                    </motion.span>
                  ) : (
                    <Icon key="idle" name={STEP_ICONS[i]} className="h-4 w-4" />
                  )}
                </AnimatePresence>
              </div>
              <span className={cn("flex-1 text-sm font-medium", done || current ? "text-ink" : "text-ink-faint")}>
                {label}
                {current && <span className="text-ink-faint">…</span>}
              </span>
              {done && <span className="text-[11px] font-semibold text-state-success">Done</span>}
              {current && (
                <motion.span
                  className="text-[11px] font-semibold text-emerald-accent"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                >
                  Working
                </motion.span>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
