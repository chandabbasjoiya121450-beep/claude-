import { motion } from "framer-motion";
import { PageHeader, SectionTitle } from "@/components/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { CompetitionBadge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { GrowthAreaChart, AudienceDonut } from "@/components/charts/Charts";
import { AI_REPORT, RECOMMENDED_TOPICS } from "@/lib/data";
import { useApp } from "@/store";

const PLAYBOOK = [
  { label: "Thumbnail Style", icon: "Palette", value: "High-contrast, single subject", detail: "Muted background, one bold focal point, 3–4 word overlay." },
  { label: "Hook Style", icon: "Zap", value: "Cold-open mystery", detail: "Open mid-action, pose the question in the first 5 seconds." },
  { label: "Upload Schedule", icon: "Calendar", value: "Tue & Fri, 2×/week", detail: "Consistency beats volume for this audience." },
  { label: "Best Video Length", icon: "Clock", value: "12–18 minutes", detail: "Retention peaks here; avoid padding past 20 min." },
];

const SEO = [
  "Lead titles with the intrigue, not the keyword",
  "Front-load transcripts with target phrases",
  "Use chaptered timestamps for watch-time",
  "Pin a curiosity-gap comment to boost engagement",
];

const MONETIZATION = [
  "Mid-roll at the natural act break (~min 7)",
  "Sponsor reads under 60s keep retention",
  "Launch a channel membership at 100K",
  "Bundle back-catalog into a paid playlist",
];

export function AIReport() {
  const { navigate, toast } = useApp();

  return (
    <div>
      <PageHeader
        icon="Sparkles"
        eyebrow="AI-generated"
        title="Growth Strategy Report"
        subtitle="A complete, AI-authored playbook for Untold Chronicles and its niche."
        actions={
          <>
            <button onClick={() => { navigate("exports"); toast({ kind: "success", title: "Export queued", message: "PDF report is generating." }); }} className="btn-ghost text-sm">
              <Icon name="FileText" className="h-4 w-4" /> Export PDF
            </button>
            <button onClick={() => toast({ kind: "success", title: "Report shared", message: "Link copied to clipboard." })} className="btn-primary text-sm">
              <Icon name="Share2" className="h-4 w-4" /> Share
            </button>
          </>
        }
      />

      {/* Confidence banner */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card relative mb-6 overflow-hidden p-5 sm:p-6">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-emerald-primary/15 blur-3xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-gradient text-[#04120c] shadow-glow">
              <Icon name="Wand2" className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-ink">Analysis confidence: 96%</div>
              <div className="text-xs text-ink-soft">Based on 312 videos, 42 competitors and 90 days of signal.</div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            {[{ l: "Opportunity", v: "91" }, { l: "Growth", v: "84" }, { l: "Monetization", v: "88" }].map((k) => (
              <div key={k.l} className="text-center">
                <div className="text-2xl font-extrabold text-emerald-accent">{k.v}</div>
                <div className="text-[10px] uppercase tracking-wider text-ink-faint">{k.l}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Section cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {AI_REPORT.map((s, i) => (
          <motion.div key={s.key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card p-5">
            <div className="mb-3 flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-primary/10 text-emerald-accent">
                <Icon name={s.icon} className="h-4 w-4" />
              </div>
              <h3 className="text-base font-bold text-ink">{s.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-ink-soft">{s.body}</p>
            {s.bullets && (
              <div className="mt-3 space-y-1.5">
                {s.bullets.map((b) => (
                  <div key={b} className="flex items-center gap-2 text-xs text-ink-soft">
                    <Icon name="Check" className="h-3.5 w-3.5 text-emerald-accent" strokeWidth={3} /> {b}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-5 lg:col-span-2">
          <SectionTitle title="Future Prediction" hint="modeled 12-month trajectory" icon="TrendingUp" />
          <GrowthAreaChart />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-5">
          <SectionTitle title="Audience Split" icon="Globe" />
          <AudienceDonut />
        </motion.div>
      </div>

      {/* Recommended topics */}
      <div className="mt-6">
        <SectionTitle title="Recommended Video Topics" icon="Lightbulb" />
        <div className="card overflow-hidden">
          {RECOMMENDED_TOPICS.map((t, i) => (
            <motion.div key={t.topic} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center gap-4 border-b border-line px-4 py-3.5 transition hover:bg-bg-hover last:border-0">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-primary/10 text-sm font-bold text-emerald-accent">{i + 1}</span>
              <span className="flex-1 text-sm font-medium text-ink">{t.topic}</span>
              <CompetitionBadge level={t.competition} />
              <div className="hidden w-32 items-center gap-2 sm:flex">
                <Progress value={t.score} />
                <span className="w-8 text-right text-xs font-bold text-emerald-accent">{t.score}</span>
              </div>
              <button onClick={() => toast({ kind: "success", title: "Topic saved", message: t.topic })} className="grid h-8 w-8 place-items-center rounded-lg text-ink-faint hover:bg-bg-hover hover:text-emerald-accent">
                <Icon name="Bookmark" className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Production playbook */}
      <div className="mt-6">
        <SectionTitle title="Production Playbook" icon="Layers" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PLAYBOOK.map((p, i) => (
            <motion.div key={p.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card p-5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-primary/10 text-emerald-accent">
                <Icon name={p.icon} className="h-5 w-5" />
              </div>
              <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-ink-faint">{p.label}</div>
              <div className="mt-1 text-sm font-bold text-ink">{p.value}</div>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">{p.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SEO + Monetization */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
          <SectionTitle title="SEO Suggestions" icon="Search" />
          <div className="space-y-2.5">
            {SEO.map((s) => (
              <div key={s} className="flex items-start gap-3 rounded-xl border border-line bg-black/20 p-3">
                <Icon name="Check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent" strokeWidth={3} />
                <span className="text-sm text-ink-soft">{s}</span>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
          <SectionTitle title="Monetization Suggestions" icon="DollarSign" />
          <div className="space-y-2.5">
            {MONETIZATION.map((s) => (
              <div key={s} className="flex items-start gap-3 rounded-xl border border-line bg-black/20 p-3">
                <Icon name="DollarSign" className="mt-0.5 h-4 w-4 shrink-0 text-state-success" />
                <span className="text-sm text-ink-soft">{s}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Future prediction callout */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card mt-6 flex flex-col items-start gap-4 border-emerald-primary/20 bg-gradient-to-br from-emerald-primary/10 to-transparent p-6 sm:flex-row sm:items-center">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-gradient text-[#04120c] shadow-glow">
          <Icon name="Rocket" className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-ink">Future Prediction</h3>
          <p className="mt-1 text-sm text-ink-soft">
            If cadence holds at 2–3 uploads/week with a shorts funnel, we model <span className="font-bold text-emerald-accent">2.1× subscriber growth</span> and a jump to <span className="font-bold text-emerald-accent">$11.80 RPM</span> within 6 months. Confidence: 88%.
          </p>
        </div>
        <button onClick={() => navigate("finder")} className="btn-primary text-sm">
          <Icon name="Radar" className="h-4 w-4" /> Analyze another
        </button>
      </motion.div>
    </div>
  );
}
