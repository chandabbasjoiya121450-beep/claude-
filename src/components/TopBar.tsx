import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/store";
import { Icon } from "./ui/Icon";
import { cn } from "@/lib/utils";

export function TopBar({ onMenu }: { onMenu: () => void }) {
  const { setPaletteOpen, credits, toast, navigate } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [dark, setDark] = useState(true);

  const notifications = [
    { icon: "TrendingUp", title: "New trending topic", body: "\"The Chernobyl Divers\" is up 342%", time: "2m" },
    { icon: "Ghost", title: "Hidden channel found", body: "3 low-competition gems match your niche", time: "1h" },
    { icon: "CheckCircle2", title: "Report ready", body: "Faceless History Expansion is complete", time: "3h" },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-bg/70 px-4 backdrop-blur-2xl sm:px-6">
      <button onClick={onMenu} className="rounded-lg p-2 text-ink-soft hover:bg-bg-hover lg:hidden">
        <Icon name="Layers" className="h-5 w-5" />
      </button>

      {/* Global search → command palette */}
      <button
        onClick={() => setPaletteOpen(true)}
        className="group flex h-10 flex-1 items-center gap-3 rounded-xl border border-line bg-black/20 px-3.5 text-sm text-ink-faint transition-all hover:border-white/15 hover:bg-black/30 sm:max-w-md"
      >
        <Icon name="Search" className="h-4 w-4 shrink-0" />
        <span className="flex-1 truncate text-left">Search channels, niches, topics…</span>
        <kbd className="hidden items-center gap-0.5 rounded-md border border-line bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-semibold text-ink-soft sm:flex">
          <Icon name="Command" className="h-3 w-3" /> K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        {/* API status */}
        <div className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1.5 md:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-state-success opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-state-success" />
          </span>
          <span className="text-xs font-medium text-ink-soft">API Operational</span>
        </div>

        {/* Credits */}
        <button
          onClick={() => navigate("settings")}
          className="hidden items-center gap-1.5 rounded-full border border-emerald-primary/20 bg-emerald-primary/10 px-3 py-1.5 text-xs font-semibold text-emerald-accent transition hover:bg-emerald-primary/20 sm:flex"
        >
          <Icon name="Zap" className="h-3.5 w-3.5" />
          {credits.toLocaleString()}
        </button>

        {/* Theme toggle (dark-only, animated affordance) */}
        <button
          onClick={() => {
            setDark((d) => !d);
            toast({ kind: "info", title: "Dark mode only", message: "StoryScope AI is crafted for the dark." });
          }}
          className="grid h-10 w-10 place-items-center rounded-xl border border-line text-ink-soft transition hover:bg-bg-hover hover:text-ink"
          title="Theme"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={dark ? "moon" : "sun"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Icon name={dark ? "Moon" : "Sun"} className="h-[18px] w-[18px]" />
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen((o) => !o)}
            className="relative grid h-10 w-10 place-items-center rounded-xl border border-line text-ink-soft transition hover:bg-bg-hover hover:text-ink"
          >
            <Icon name="Bell" className="h-[18px] w-[18px]" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-state-danger ring-2 ring-bg" />
          </button>
          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="glass-strong absolute right-0 top-12 z-50 w-80 rounded-2xl p-2 shadow-card"
                >
                  <div className="flex items-center justify-between px-3 py-2">
                    <span className="text-sm font-semibold text-ink">Notifications</span>
                    <span className="rounded-md bg-emerald-primary/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-accent">3 new</span>
                  </div>
                  <div className="space-y-1">
                    {notifications.map((n, i) => (
                      <div key={i} className="flex gap-3 rounded-xl p-2.5 transition hover:bg-bg-hover">
                        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-primary/10 text-emerald-accent">
                          <Icon name={n.icon} className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-ink">{n.title}</div>
                          <div className="truncate text-xs text-ink-soft">{n.body}</div>
                        </div>
                        <span className="ml-auto text-[10px] text-ink-faint">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <button
          onClick={() => navigate("profile")}
          className={cn(
            "flex items-center gap-2 rounded-xl border border-line py-1 pl-1 pr-2 transition hover:bg-bg-hover",
          )}
        >
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 text-sm font-bold text-[#04120c]">
            C
          </div>
          <div className="hidden text-left leading-tight sm:block">
            <div className="text-xs font-semibold text-ink">Chand Abbas</div>
            <div className="text-[10px] text-ink-faint">Pro</div>
          </div>
          <Icon name="ChevronDown" className="hidden h-4 w-4 text-ink-faint sm:block" />
        </button>
      </div>
    </header>
  );
}
