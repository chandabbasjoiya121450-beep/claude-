import { motion } from "framer-motion";
import { PageHeader, SectionTitle } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { GrowthAreaChart, AudienceDonut, PerformanceRadar } from "@/components/charts/Charts";
import { Icon } from "@/components/ui/Icon";
import { CompetitionBadge, Pill } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { NICHES, PROJECTS, TRENDS } from "@/lib/data";
import { formatCompact } from "@/lib/utils";
import { useApp } from "@/store";

export function Dashboard() {
  const { navigate, setAnalyzed, toast } = useApp();

  return (
    <div>
      <PageHeader
        eyebrow="Welcome back, Chand"
        title="Your growth command center"
        subtitle="A live snapshot of your research, opportunities, and the YouTube ecosystem you're tracking."
        actions={
          <>
            <button onClick={() => navigate("report")} className="btn-ghost text-sm">
              <Icon name="Sparkles" className="h-4 w-4" /> AI Report
            </button>
            <button
              onClick={() => {
                setAnalyzed(false);
                navigate("finder");
              }}
              className="btn-primary text-sm"
            >
              <Icon name="Radar" className="h-4 w-4" /> New Analysis
            </button>
          </>
        }
      />

      {/* Headline stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="Users" label="Channels Tracked" value={<AnimatedNumber value={1284} />} delta={12} spark={[20, 28, 26, 34, 40, 44, 52, 60, 58, 66, 72, 80]} index={0} />
        <StatCard icon="Target" label="Avg Opportunity" value={<AnimatedNumber value={87} suffix="/100" />} delta={6} accent="#22C55E" spark={[60, 62, 61, 65, 70, 68, 74, 78, 80, 82, 85, 87]} index={1} />
        <StatCard icon="Ghost" label="Hidden Gems Found" value={<AnimatedNumber value={42} />} delta={9} accent="#34D399" spark={[10, 14, 18, 16, 22, 28, 30, 34, 36, 38, 40, 42]} index={2} />
        <StatCard icon="DollarSign" label="Avg Est. RPM" value={<AnimatedNumber value={9.4} prefix="$" decimals={1} />} delta={-3} accent="#F59E0B" spark={[12, 11, 10.5, 10, 9.8, 9.6, 9.5, 9.4, 9.4, 9.5, 9.4, 9.4]} index={3} />
      </div>

      {/* Charts row */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-5 lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <SectionTitle title="Growth Trajectory" hint="last 12 months" icon="TrendingUp" />
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-ink-soft"><span className="h-2 w-2 rounded-full bg-emerald-accent" /> Subscribers</span>
              <span className="flex items-center gap-1.5 text-ink-soft"><span className="h-2 w-2 rounded-full bg-emerald-primary" /> Views</span>
            </div>
          </div>
          <GrowthAreaChart />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card p-5">
          <SectionTitle title="Audience by Region" icon="Globe" />
          <AudienceDonut />
        </motion.div>
      </div>

      {/* Lower grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Recent projects */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <SectionTitle title="Recent Projects" icon="FolderKanban" />
            <button onClick={() => navigate("projects")} className="text-xs font-semibold text-emerald-accent hover:underline">
              View all
            </button>
          </div>
          <div className="space-y-2">
            {PROJECTS.slice(0, 4).map((p) => (
              <button
                key={p.id}
                onClick={() => navigate("report")}
                className="flex w-full items-center gap-3 rounded-xl border border-line bg-black/20 p-3 text-left transition hover:border-emerald-primary/30 hover:bg-bg-hover"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-primary/10 text-emerald-accent">
                  <Icon name="FolderKanban" className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-ink">{p.name}</div>
                  <div className="text-xs text-ink-faint">{p.channel} · {p.channels} channels · {p.date}</div>
                </div>
                <div className="hidden items-center gap-3 sm:flex">
                  <div className="text-right">
                    <div className="text-sm font-bold text-emerald-accent">{p.opportunity}</div>
                    <div className="text-[10px] text-ink-faint">opp score</div>
                  </div>
                  <Pill tone={p.status === "Complete" ? "emerald" : "warning"}>{p.status}</Pill>
                </div>
                <Icon name="ChevronRight" className="h-4 w-4 text-ink-faint" />
              </button>
            ))}
          </div>
        </motion.div>

        {/* AI suggestions */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card relative overflow-hidden p-5">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-primary/20 blur-3xl" />
          <SectionTitle title="AI Suggestions" icon="Wand2" />
          <div className="space-y-3">
            {[
              { icon: "Rocket", text: "Enter “Cold War Espionage” — demand is high, competition low." },
              { icon: "Lightbulb", text: "Post 2–3× weekly to hit your 6-month growth model." },
              { icon: "Flame", text: "“The Chernobyl Divers” is trending +342% this week." },
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-emerald-primary/15 bg-emerald-primary/[0.06] p-3">
                <Icon name={s.icon} className="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent" />
                <p className="text-xs leading-relaxed text-ink-soft">{s.text}</p>
              </div>
            ))}
          </div>
          <button
            onClick={() => {
              navigate("niches");
              toast({ kind: "success", title: "Opening niche explorer" });
            }}
            className="btn-soft mt-4 w-full justify-center"
          >
            Explore opportunities <Icon name="ArrowRight" className="h-4 w-4" />
          </button>
        </motion.div>
      </div>

      {/* Performance + trending */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-5">
          <SectionTitle title="You vs Market" icon="Hexagon" />
          <PerformanceRadar />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <SectionTitle title="Trending Now" icon="Flame" />
            <button onClick={() => navigate("trending")} className="text-xs font-semibold text-emerald-accent hover:underline">
              View all
            </button>
          </div>
          <div className="space-y-2">
            {TRENDS.slice(0, 5).map((t, i) => (
              <div key={t.topic} className="flex items-center gap-3 rounded-xl border border-line bg-black/20 p-3">
                <span className="w-5 text-center text-sm font-bold text-ink-faint">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-ink">{t.topic}</div>
                  <div className="text-xs text-ink-faint">{t.category} · {formatCompact(t.volume)} searches</div>
                </div>
                <CompetitionBadge level={t.competition} />
                <span className="flex items-center gap-1 text-xs font-bold text-state-success">
                  <Icon name="TrendingUp" className="h-3.5 w-3.5" /> +{t.change}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Niche quick strip */}
      <div className="mt-6">
        <SectionTitle title="Top Niche Opportunities" icon="Compass" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {NICHES.slice(0, 4).map((n, i) => (
            <motion.button
              key={n.name}
              onClick={() => navigate("niches")}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.05 }}
              whileHover={{ y: -4 }}
              className="card p-4 text-left"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-ink">{n.name}</span>
                <CompetitionBadge level={n.competition} />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-ink-soft">
                <span>Opportunity</span>
                <span className="font-bold text-emerald-accent">{n.opportunity}/100</span>
              </div>
              <div className="mt-2">
                <Progress value={n.opportunity} delay={0.4 + i * 0.05} />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-ink-faint">
                <span>${n.rpm} RPM</span>
                <span>{n.channels} channels</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
