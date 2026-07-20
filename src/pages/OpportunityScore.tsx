import { motion } from "framer-motion";
import { PageHeader, SectionTitle } from "@/components/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { Progress } from "@/components/ui/Progress";
import { PerformanceRadar } from "@/components/charts/Charts";
import { useApp } from "@/store";

const FACTORS = [
  { label: "Market demand", value: 92, weight: "25%", icon: "Flame" },
  { label: "Competition gap", value: 78, weight: "20%", icon: "Swords" },
  { label: "Monetization", value: 88, weight: "18%", icon: "DollarSign" },
  { label: "Growth velocity", value: 84, weight: "15%", icon: "TrendingUp" },
  { label: "Audience overlap", value: 71, weight: "12%", icon: "Users" },
  { label: "Content scalability", value: 80, weight: "10%", icon: "Layers" },
];

export function OpportunityScore() {
  const { navigate } = useApp();
  const total = 91;
  const size = 200;
  const stroke = 16;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <div>
      <PageHeader
        icon="Target"
        eyebrow="Scoring engine"
        title="Opportunity Score"
        subtitle="A weighted, explainable score that blends demand, competition, monetization and growth into one number."
        actions={
          <button onClick={() => navigate("report")} className="btn-primary text-sm">
            <Icon name="Sparkles" className="h-4 w-4" /> Full report
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Big ring */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card relative flex flex-col items-center justify-center overflow-hidden p-8">
          <div className="pointer-events-none absolute inset-0 bg-emerald-primary/[0.05]" />
          <div className="relative grid place-items-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="-rotate-90">
              <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} fill="none" />
              <motion.circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                stroke="#34D399"
                strokeWidth={stroke}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={c}
                initial={{ strokeDashoffset: c }}
                animate={{ strokeDashoffset: c - (total / 100) * c }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ filter: "drop-shadow(0 0 12px rgba(52,211,153,0.55))" }}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-5xl font-black text-ink">{total}</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-accent">Excellent</span>
            </div>
          </div>
          <p className="relative mt-6 max-w-xs text-center text-sm text-ink-soft">
            This niche sits in the top <span className="font-bold text-emerald-accent">9%</span> of scanned opportunities.
          </p>
        </motion.div>

        {/* Factor breakdown */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6 lg:col-span-2">
          <SectionTitle title="Score breakdown" hint="weighted factors" icon="Gauge" />
          <div className="space-y-4">
            {FACTORS.map((f, i) => (
              <div key={f.label}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-ink">
                    <Icon name={f.icon} className="h-4 w-4 text-emerald-accent" /> {f.label}
                    <span className="rounded-md bg-white/[0.05] px-1.5 py-0.5 text-[10px] font-semibold text-ink-faint">{f.weight}</span>
                  </span>
                  <span className="text-sm font-bold text-ink">{f.value}</span>
                </div>
                <Progress value={f.value} delay={0.1 + i * 0.06} />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-5">
          <SectionTitle title="Profile radar" icon="Hexagon" />
          <PerformanceRadar />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card p-6">
          <SectionTitle title="What this means" icon="Lightbulb" />
          <div className="space-y-3">
            {[
              { icon: "CheckCircle2", tone: "text-state-success", text: "Enter now — the window is open before saturation." },
              { icon: "AlertTriangle", tone: "text-state-warning", text: "Watch thumbnail consistency; it's the biggest leak." },
              { icon: "Rocket", tone: "text-emerald-accent", text: "A shorts funnel could lift discovery by ~28%." },
              { icon: "DollarSign", tone: "text-state-success", text: "RPM is above niche median — monetize early." },
            ].map((r2, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-line bg-black/20 p-3">
                <Icon name={r2.icon} className={`mt-0.5 h-4 w-4 shrink-0 ${r2.tone}`} />
                <p className="text-sm text-ink-soft">{r2.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
