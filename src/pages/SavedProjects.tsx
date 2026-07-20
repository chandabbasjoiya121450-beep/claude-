import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { Pill } from "@/components/ui/Badge";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { EmptyState } from "@/components/States";
import { PROJECTS } from "@/lib/data";
import { useApp } from "@/store";

export function SavedProjects() {
  const { navigate, toast, saved } = useApp();
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <div>
      <PageHeader
        icon="FolderKanban"
        eyebrow="Your workspace"
        title="Saved Projects"
        subtitle="Every analysis you've run, saved for later. Pick up where you left off."
        actions={
          <>
            <div className="flex items-center gap-1 rounded-xl border border-line bg-black/20 p-1">
              <button onClick={() => setView("grid")} className={`grid h-8 w-8 place-items-center rounded-lg ${view === "grid" ? "bg-emerald-primary/20 text-emerald-accent" : "text-ink-faint"}`}>
                <Icon name="LayoutDashboard" className="h-4 w-4" />
              </button>
              <button onClick={() => setView("list")} className={`grid h-8 w-8 place-items-center rounded-lg ${view === "list" ? "bg-emerald-primary/20 text-emerald-accent" : "text-ink-faint"}`}>
                <Icon name="Layers" className="h-4 w-4" />
              </button>
            </div>
            <button onClick={() => { setView("grid"); navigate("finder"); }} className="btn-primary text-sm">
              <Icon name="Plus" className="h-4 w-4" /> New project
            </button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total projects", value: PROJECTS.length, icon: "FolderKanban" },
          { label: "Saved channels", value: saved.size, icon: "Bookmark" },
          { label: "Avg opportunity", value: "84", icon: "Target" },
          { label: "This month", value: 3, icon: "Calendar" },
        ].map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card p-4">
            <div className="flex items-center gap-2 text-emerald-accent">
              <Icon name={k.icon} className="h-4 w-4" />
              <span className="text-xl font-extrabold text-ink">{k.value}</span>
            </div>
            <div className="mt-1 text-xs text-ink-faint">{k.label}</div>
          </motion.div>
        ))}
      </div>

      {PROJECTS.length === 0 ? (
        <EmptyState icon="FolderKanban" title="No projects yet" message="Run your first analysis to create a project." />
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }} className="card group p-5">
              <div className="flex items-start justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-primary/10 text-emerald-accent">
                  <Icon name="FolderKanban" className="h-5 w-5" />
                </div>
                <ScoreRing score={p.opportunity} size={48} stroke={5} />
              </div>
              <h3 className="mt-4 text-base font-bold text-ink">{p.name}</h3>
              <div className="mt-1 text-xs text-ink-faint">{p.channel}</div>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-ink-soft">
                <span>{p.channels} channels</span>
                <span>{p.date}</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <button onClick={() => navigate("report")} className="btn-soft flex-1 justify-center py-1.5 text-xs">
                  <Icon name="Eye" className="h-3.5 w-3.5" /> Open
                </button>
                <Pill tone={p.status === "Complete" ? "emerald" : p.status === "Draft" ? "neutral" : "warning"}>{p.status}</Pill>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden">
          {PROJECTS.map((p, i) => (
            <motion.button
              key={p.id}
              onClick={() => navigate("report")}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex w-full items-center gap-4 border-b border-line px-4 py-3.5 text-left transition hover:bg-bg-hover last:border-0"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-primary/10 text-emerald-accent">
                <Icon name="FolderKanban" className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-ink">{p.name}</div>
                <div className="text-xs text-ink-faint">{p.channel} · {p.channels} channels</div>
              </div>
              <span className="hidden text-xs text-ink-faint sm:block">{p.date}</span>
              <span className="text-sm font-bold text-emerald-accent">{p.opportunity}</span>
              <Pill tone={p.status === "Complete" ? "emerald" : p.status === "Draft" ? "neutral" : "warning"}>{p.status}</Pill>
            </motion.button>
          ))}
        </div>
      )}

      <button onClick={() => toast({ kind: "info", title: "Tip", message: "Press ⌘K to jump anywhere fast." })} className="sr-only">tip</button>
    </div>
  );
}
