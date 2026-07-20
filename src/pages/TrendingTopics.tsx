import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader, SectionTitle } from "@/components/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { CompetitionBadge } from "@/components/ui/Badge";
import { ViewsLineChart } from "@/components/charts/Charts";
import { Sparkline } from "@/components/ui/Sparkline";
import { TRENDS } from "@/lib/data";
import { formatCompact, seeded } from "@/lib/utils";
import { useApp } from "@/store";

const CATEGORIES = ["All", "History", "Tech", "Finance", "Documentary", "True Crime", "Science", "Business"];

export function TrendingTopics() {
  const { toast, navigate } = useApp();
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? TRENDS : TRENDS.filter((t) => t.category === cat);

  return (
    <div>
      <PageHeader
        icon="Flame"
        eyebrow="Right now"
        title="Trending Topics"
        subtitle="Ride the wave early. These topics are accelerating in search and watch-time this week."
        actions={
          <button onClick={() => toast({ kind: "success", title: "Watchlist updated" })} className="btn-ghost text-sm">
            <Icon name="Bookmark" className="h-4 w-4" /> Save watchlist
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-5 lg:col-span-2">
          <SectionTitle title="Momentum" hint="7-day search velocity" icon="TrendingUp" />
          <ViewsLineChart />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card relative overflow-hidden p-5">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-state-warning/20 blur-3xl" />
          <div className="mb-1 text-[11px] font-bold uppercase tracking-widest text-state-warning">Hottest</div>
          <h3 className="text-xl font-extrabold text-ink">{TRENDS[0].topic}</h3>
          <div className="mt-2 flex items-center gap-2 text-sm">
            <span className="flex items-center gap-1 font-bold text-state-success"><Icon name="TrendingUp" className="h-4 w-4" /> +{TRENDS[0].change}%</span>
            <span className="text-ink-faint">·</span>
            <span className="text-ink-soft">{formatCompact(TRENDS[0].volume)} searches</span>
          </div>
          <div className="mt-4"><Sparkline data={[20, 30, 28, 40, 55, 60, 80, 96]} width={260} height={60} color="#F59E0B" /></div>
          <button onClick={() => navigate("finder")} className="btn-soft mt-4 w-full justify-center">
            Analyze this topic <Icon name="ArrowRight" className="h-4 w-4" />
          </button>
        </motion.div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "chip-active" : ""}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        {filtered.map((t, i) => {
          const rng = seeded(i + 3);
          const spark = Array.from({ length: 8 }, (_, k) => 30 + k * 6 + rng() * 30);
          return (
            <motion.div
              key={t.topic}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-4 border-b border-line px-4 py-3.5 transition hover:bg-bg-hover last:border-0"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.04] text-sm font-bold text-ink-faint">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-ink">{t.topic}</div>
                <div className="text-xs text-ink-faint">{t.category} · {formatCompact(t.volume)} monthly searches</div>
              </div>
              <div className="hidden sm:block"><Sparkline data={spark} width={90} height={30} color="#34D399" /></div>
              <CompetitionBadge level={t.competition} />
              <span className="flex w-16 items-center justify-end gap-1 text-sm font-bold text-state-success">
                <Icon name="TrendingUp" className="h-3.5 w-3.5" /> +{t.change}%
              </span>
              <button onClick={() => navigate("finder")} className="grid h-8 w-8 place-items-center rounded-lg text-ink-faint hover:bg-bg-hover hover:text-emerald-accent">
                <Icon name="ArrowUpRight" className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
