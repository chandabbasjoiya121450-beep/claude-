import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader, SectionTitle } from "@/components/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { Progress } from "@/components/ui/Progress";
import { cn } from "@/lib/utils";
import { useApp } from "@/store";

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle} className={cn("relative h-6 w-11 shrink-0 rounded-full transition", on ? "bg-emerald-primary" : "bg-white/10")}>
      <motion.span layout className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow" animate={{ left: on ? 22 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
    </button>
  );
}

const SHORTCUTS = [
  { keys: ["⌘", "K"], label: "Command palette" },
  { keys: ["⌘", "N"], label: "New analysis" },
  { keys: ["⌘", "F"], label: "Open filters" },
  { keys: ["⌘", "E"], label: "Export report" },
  { keys: ["G", "D"], label: "Go to dashboard" },
  { keys: ["?"], label: "Show shortcuts" },
];

const TABS = ["General", "Notifications", "Appearance", "Shortcuts", "Billing"] as const;

export function Settings() {
  const { toast, credits } = useApp();
  const [tab, setTab] = useState<(typeof TABS)[number]>("General");
  const [toggles, setToggles] = useState({
    email: true,
    push: false,
    weekly: true,
    trends: true,
    reduceMotion: false,
    autoSave: true,
  });
  const flip = (k: keyof typeof toggles) => setToggles((t) => ({ ...t, [k]: !t[k] }));

  return (
    <div>
      <PageHeader
        icon="Settings"
        eyebrow="Preferences"
        title="Settings"
        subtitle="Fine-tune StoryScope AI to work exactly how you like."
        actions={
          <button onClick={() => toast({ kind: "success", title: "Settings saved" })} className="btn-primary text-sm">
            <Icon name="Save" className="h-4 w-4" /> Save changes
          </button>
        }
      />

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto lg:w-52 lg:flex-col lg:overflow-visible">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                tab === t ? "bg-emerald-primary/15 text-emerald-accent" : "text-ink-soft hover:bg-bg-hover hover:text-ink",
              )}
            >
              <Icon
                name={t === "General" ? "Settings" : t === "Notifications" ? "Bell" : t === "Appearance" ? "Palette" : t === "Shortcuts" ? "Keyboard" : "CreditCard"}
                className="h-4 w-4"
              />
              {t}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-4">
          {tab === "General" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
              <SectionTitle title="General" icon="Settings" />
              <div className="space-y-4">
                <div>
                  <label className="label mb-1.5 block">Workspace name</label>
                  <input className="input" defaultValue="Chand Abbas's Space" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label mb-1.5 block">Default region</label>
                    <select className="input" defaultValue="United States">
                      {["United States", "United Kingdom", "Germany", "Global"].map((o) => <option key={o} className="bg-bg-soft">{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label mb-1.5 block">Default language</label>
                    <select className="input" defaultValue="English">
                      {["English", "German", "French", "Spanish"].map((o) => <option key={o} className="bg-bg-soft">{o}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-line bg-black/20 px-4 py-3">
                  <div><div className="text-sm font-medium text-ink">Auto-save projects</div><div className="text-xs text-ink-faint">Save every analysis automatically</div></div>
                  <Toggle on={toggles.autoSave} onToggle={() => flip("autoSave")} />
                </div>
              </div>
            </motion.div>
          )}

          {tab === "Notifications" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
              <SectionTitle title="Notifications" icon="Bell" />
              <div className="space-y-3">
                {[
                  { k: "email" as const, t: "Email notifications", d: "Reports & weekly summaries" },
                  { k: "push" as const, t: "Push notifications", d: "Real-time alerts in your browser" },
                  { k: "weekly" as const, t: "Weekly digest", d: "Top opportunities every Monday" },
                  { k: "trends" as const, t: "Trend alerts", d: "When a topic spikes in your niche" },
                ].map((r) => (
                  <div key={r.k} className="flex items-center justify-between rounded-xl border border-line bg-black/20 px-4 py-3">
                    <div><div className="text-sm font-medium text-ink">{r.t}</div><div className="text-xs text-ink-faint">{r.d}</div></div>
                    <Toggle on={toggles[r.k]} onToggle={() => flip(r.k)} />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === "Appearance" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
              <SectionTitle title="Appearance" icon="Palette" />
              <div className="space-y-4">
                <div>
                  <label className="label mb-2 block">Theme</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative rounded-2xl border-2 border-emerald-primary/50 bg-bg p-4">
                      <div className="mb-2 flex gap-1.5">
                        <span className="h-6 w-6 rounded-lg bg-emerald-gradient" />
                        <span className="h-6 flex-1 rounded-lg bg-bg-card" />
                      </div>
                      <div className="text-sm font-semibold text-ink">Dark Emerald</div>
                      <Icon name="CheckCircle2" className="absolute right-3 top-3 h-4 w-4 text-emerald-accent" />
                    </div>
                    <div className="rounded-2xl border border-line bg-black/20 p-4 opacity-50">
                      <div className="mb-2 flex gap-1.5"><span className="h-6 w-6 rounded-lg bg-white/20" /><span className="h-6 flex-1 rounded-lg bg-white/10" /></div>
                      <div className="text-sm font-semibold text-ink-soft">Light (soon)</div>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-ink-faint">StoryScope AI is crafted dark-first for long research sessions.</p>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-line bg-black/20 px-4 py-3">
                  <div><div className="text-sm font-medium text-ink">Reduce motion</div><div className="text-xs text-ink-faint">Minimize animations</div></div>
                  <Toggle on={toggles.reduceMotion} onToggle={() => flip("reduceMotion")} />
                </div>
              </div>
            </motion.div>
          )}

          {tab === "Shortcuts" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
              <SectionTitle title="Keyboard Shortcuts" icon="Keyboard" />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SHORTCUTS.map((s) => (
                  <div key={s.label} className="flex items-center justify-between rounded-xl border border-line bg-black/20 px-4 py-3">
                    <span className="text-sm text-ink-soft">{s.label}</span>
                    <span className="flex items-center gap-1">
                      {s.keys.map((k) => (
                        <kbd key={k} className="rounded-md border border-line bg-white/[0.04] px-2 py-0.5 text-xs font-semibold text-ink">{k}</kbd>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === "Billing" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden p-6">
              <SectionTitle title="Billing & Credits" icon="CreditCard" />
              <div className="rounded-2xl border border-emerald-primary/20 bg-gradient-to-br from-emerald-primary/10 to-transparent p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon name="Crown" className="h-5 w-5 text-emerald-accent" />
                    <span className="text-lg font-bold text-ink">Pro Plan</span>
                  </div>
                  <span className="rounded-full bg-emerald-primary/20 px-3 py-1 text-xs font-bold text-emerald-accent">Active</span>
                </div>
                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-xs"><span className="text-ink-soft">Credits used</span><span className="font-semibold text-ink">{(5000 - credits).toLocaleString()} / 5,000</span></div>
                  <Progress value={((5000 - credits) / 5000) * 100} color="#34D399" />
                </div>
                <button onClick={() => toast({ kind: "success", title: "Redirecting to billing" })} className="btn-primary mt-5 w-full">
                  <Icon name="Zap" className="h-4 w-4" /> Upgrade to Enterprise
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
