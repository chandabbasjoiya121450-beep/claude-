import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { ChannelCard } from "@/components/ChannelCard";
import { Icon } from "@/components/ui/Icon";
import { CHANNELS } from "@/lib/data";
import { useApp } from "@/store";

export function CompetitorSearch() {
  const { toast, navigate } = useApp();
  const [q, setQ] = useState("Faceless historical storytelling");
  const competitors = [...CHANNELS].sort((a, b) => b.similarity - a.similarity).slice(0, 9);

  return (
    <div>
      <PageHeader
        icon="Swords"
        eyebrow="Head to head"
        title="Competitor Search"
        subtitle="Find the channels fighting for your audience — ranked by overlap, then pick your battles."
        actions={
          <button onClick={() => navigate("compare")} className="btn-primary text-sm">
            <Icon name="GitCompare" className="h-4 w-4" /> Compare mode
          </button>
        }
      />

      <div className="glass-strong mb-6 flex flex-col items-center gap-2 rounded-2xl p-2.5 sm:flex-row">
        <div className="flex w-full flex-1 items-center gap-3 px-3">
          <Icon name="Search" className="h-5 w-5 text-ink-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by niche, keyword, or channel…"
            className="w-full bg-transparent py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint"
          />
        </div>
        <button
          onClick={() => toast({ kind: "success", title: "Search updated", message: `${competitors.length} competitors found` })}
          className="btn-primary w-full py-2.5 text-sm sm:w-auto"
        >
          <Icon name="Search" className="h-4 w-4" /> Search
        </button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Direct competitors", value: "24", icon: "Swords" },
          { label: "Avg overlap", value: "82%", icon: "Sparkles" },
          { label: "Weakest rival", value: "Low", icon: "TrendingDown" },
          { label: "Market gap", value: "High", icon: "Target" },
        ].map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card p-4">
            <div className="flex items-center gap-2 text-emerald-accent">
              <Icon name={k.icon} className="h-4 w-4" />
              <span className="text-lg font-extrabold text-ink">{k.value}</span>
            </div>
            <div className="mt-1 text-xs text-ink-faint">{k.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {competitors.map((c, i) => (
          <ChannelCard key={c.id} channel={c} index={i} />
        ))}
      </div>
    </div>
  );
}
