import { motion } from "framer-motion";
import { PageHeader, SectionTitle } from "@/components/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { CompetitionBadge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { UploadBarChart } from "@/components/charts/Charts";
import { NICHES } from "@/lib/data";
import { useApp } from "@/store";

export function NicheExplorer() {
  const { navigate, toast } = useApp();
  const sorted = [...NICHES].sort((a, b) => b.opportunity - a.opportunity);
  const top = sorted[0];

  return (
    <div>
      <PageHeader
        icon="Compass"
        eyebrow="Untapped territory"
        title="Niche Explorer"
        subtitle="Surface under-served niches with high demand and low competition before everyone else does."
        actions={
          <button onClick={() => navigate("finder")} className="btn-ghost text-sm">
            <Icon name="Radar" className="h-4 w-4" /> Analyze a niche
          </button>
        }
      />

      {/* Spotlight + chart */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card relative overflow-hidden p-6 lg:col-span-1">
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-primary/20 blur-3xl" />
          <div className="mb-1 text-[11px] font-bold uppercase tracking-widest text-emerald-accent">Top opportunity</div>
          <h3 className="text-2xl font-extrabold text-ink">{top.name}</h3>
          <div className="mt-4 flex items-center gap-4">
            <ScoreRing score={top.opportunity} size={84} stroke={8} label="OPP" />
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2"><Icon name="Flame" className="h-4 w-4 text-state-warning" /><span className="text-ink-soft">Demand</span><span className="ml-auto font-bold text-ink">{top.demand}</span></div>
              <div className="flex items-center gap-2"><Icon name="DollarSign" className="h-4 w-4 text-state-success" /><span className="text-ink-soft">RPM</span><span className="ml-auto font-bold text-ink">${top.rpm}</span></div>
              <div className="flex items-center gap-2"><Icon name="Swords" className="h-4 w-4 text-emerald-accent" /><span className="text-ink-soft">Comp.</span><span className="ml-auto"><CompetitionBadge level={top.competition} /></span></div>
            </div>
          </div>
          <button onClick={() => { navigate("report"); toast({ kind: "success", title: "Generating niche report" }); }} className="btn-primary mt-5 w-full">
            <Icon name="Sparkles" className="h-4 w-4" /> Build strategy
          </button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-5 lg:col-span-2">
          <SectionTitle title="Demand by weekday" hint="search interest index" icon="BarChart3" />
          <UploadBarChart />
        </motion.div>
      </div>

      <SectionTitle title="All Niches" icon="Layers" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sorted.map((n, i) => (
          <motion.div
            key={n.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="card p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-ink">{n.name}</h3>
                <div className="mt-0.5 text-xs text-ink-faint">{n.channels} active channels</div>
              </div>
              <CompetitionBadge level={n.competition} />
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-xs"><span className="text-ink-soft">Demand</span><span className="font-semibold text-ink">{n.demand}</span></div>
                <Progress value={n.demand} color="#F59E0B" delay={i * 0.05} />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs"><span className="text-ink-soft">Growth</span><span className="font-semibold text-ink">{n.growth}</span></div>
                <Progress value={n.growth} color="#22C55E" delay={i * 0.05} />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs"><span className="text-ink-soft">Opportunity</span><span className="font-semibold text-emerald-accent">{n.opportunity}</span></div>
                <Progress value={n.opportunity} color="#34D399" delay={i * 0.05} />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs">
              <span className="text-ink-soft">Est. RPM <span className="font-bold text-ink">${n.rpm}</span></span>
              <button onClick={() => navigate("finder")} className="flex items-center gap-1 font-semibold text-emerald-accent hover:underline">
                Explore <Icon name="ArrowUpRight" className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
