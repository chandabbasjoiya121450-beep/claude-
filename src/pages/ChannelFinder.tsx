import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoadingSequence } from "@/components/LoadingSequence";
import { ChannelCard } from "@/components/ChannelCard";
import { FilterPanel, DEFAULT_FILTERS, type Filters } from "@/components/FilterPanel";
import { StatCard } from "@/components/StatCard";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { CompetitionBadge } from "@/components/ui/Badge";
import { SkeletonCard } from "@/components/States";
import { Icon } from "@/components/ui/Icon";
import { CHANNELS, SOURCE_CHANNEL } from "@/lib/data";
import { useApp } from "@/store";

const SAMPLE_URL = "https://youtube.com/@untoldchronicles";

export function ChannelFinder() {
  const { analyzed, setAnalyzed, navigate, toast, spendCredit } = useApp();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [gridLoading, setGridLoading] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<"opportunity" | "similarity" | "subscribers" | "growth">("opportunity");

  const startAnalysis = () => {
    if (!url.trim()) {
      setUrl(SAMPLE_URL);
    }
    setLoading(true);
  };

  const finishAnalysis = () => {
    setLoading(false);
    setAnalyzed(true);
    spendCredit();
    toast({ kind: "success", title: "Analysis complete", message: "42 similar channels discovered." });
  };

  const results = useMemo(() => {
    let list = CHANNELS.filter(
      (c) =>
        c.subscribers >= filters.minSubs &&
        c.subscribers <= filters.maxSubs &&
        c.videos >= filters.minVideos &&
        c.videos <= filters.maxVideos &&
        (filters.types.length === 0 || filters.types.includes(c.type)),
    );
    list = [...list].sort((a, b) => b[sortBy] - a[sortBy]);
    return list;
  }, [filters, sortBy]);

  const applyFilters = () => {
    setGridLoading(true);
    toast({ kind: "info", title: "Applying filters", message: "Re-scoring channels…" });
    setTimeout(() => setGridLoading(false), 700);
  };

  // ---- Loading state ----
  if (loading) {
    return <LoadingSequence onDone={finishAnalysis} />;
  }

  // ---- Hero / search state ----
  if (!analyzed) {
    return (
      <div className="flex min-h-[78vh] flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-primary/20 bg-emerald-primary/10 px-4 py-1.5 text-xs font-semibold text-emerald-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-accent" />
            </span>
            AI-powered channel intelligence
          </div>

          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-6xl">
            Find <span className="gradient-text">Hidden YouTube</span>
            <br /> Opportunities
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-ink-soft sm:text-lg">
            Analyze any YouTube channel and instantly discover competitors, hidden channels, untapped niches
            and growth opportunities — powered by AI.
          </p>

          {/* Search box */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-strong mx-auto mt-9 flex w-full max-w-2xl flex-col items-center gap-2 rounded-3xl p-2.5 shadow-card sm:flex-row"
          >
            <div className="flex w-full flex-1 items-center gap-3 px-3">
              <Icon name="Youtube" className="h-5 w-5 shrink-0 text-state-danger" />
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && startAnalysis()}
                placeholder="Paste YouTube channel URL…"
                className="w-full bg-transparent py-3 text-[15px] text-ink outline-none placeholder:text-ink-faint"
              />
            </div>
            <button onClick={startAnalysis} className="btn-primary w-full py-3 text-[15px] sm:w-auto">
              <Icon name="Sparkles" className="h-4 w-4" /> Analyze
            </button>
          </motion.div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-ink-faint">
            <span>Try:</span>
            {["@untoldchronicles", "@novatheory", "@silentfiles"].map((s) => (
              <button
                key={s}
                onClick={() => setUrl(`https://youtube.com/${s}`)}
                className="chip"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Feature strip */}
          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: "Radar", label: "Deep scan" },
              { icon: "Ghost", label: "Hidden gems" },
              { icon: "Target", label: "Opportunity" },
              { icon: "FileText", label: "AI report" },
            ].map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-white/[0.02] p-4"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-primary/10 text-emerald-accent">
                  <Icon name={f.icon} className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-ink-soft">{f.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // ---- Results dashboard ----
  const s = SOURCE_CHANNEL;
  const cards = [
    { icon: "Users", label: "Subscribers", value: <AnimatedNumber value={s.subscribers} compact />, accent: "#34D399", delta: 12 },
    { icon: "Eye", label: "Average Views", value: <AnimatedNumber value={s.avgViews} compact />, accent: "#10B981", delta: 8 },
    { icon: "MapPin", label: "Country", value: <span>{s.country.flag} {s.country_label}</span>, accent: "#22C55E" },
    { icon: "Calendar", label: "Upload Frequency", value: <span>{s.uploadsPerWeek}/wk</span>, accent: "#34D399", delta: 4 },
    { icon: "Heart", label: "Engagement", value: <AnimatedNumber value={s.engagement} decimals={1} suffix="%" />, accent: "#EF4444", delta: 5 },
    { icon: "TrendingUp", label: "Growth Score", value: <AnimatedNumber value={s.growth} suffix="/100" />, accent: "#22C55E", delta: 14 },
    { icon: "Target", label: "Opportunity Score", value: <AnimatedNumber value={s.opportunity} suffix="/100" />, accent: "#34D399", delta: 9 },
    { icon: "Swords", label: "Competition", value: <span>{s.competition}</span>, accent: "#F59E0B" },
    { icon: "DollarSign", label: "RPM Estimate", value: <AnimatedNumber value={s.rpm} prefix="$" decimals={2} />, accent: "#F59E0B", delta: -2 },
    { icon: "CreditCard", label: "Monetization", value: <AnimatedNumber value={s.monetization} suffix="%" />, accent: "#22C55E", delta: 6 },
    { icon: "Sparkles", label: "Similarity", value: <AnimatedNumber value={s.similarity} suffix="%" />, accent: "#34D399" },
    { icon: "Cpu", label: "AI Confidence", value: <AnimatedNumber value={s.aiConfidence} suffix="%" />, accent: "#10B981", delta: 3 },
  ];

  return (
    <div>
      {/* Source channel banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card relative mb-6 overflow-hidden p-5 sm:p-6"
      >
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-emerald-primary/15 blur-3xl" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${s.avatar} text-2xl font-black text-[#04120c] shadow-glow`}>
            {s.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-ink">{s.name}</h2>
              <Icon name="ShieldCheck" className="h-5 w-5 text-emerald-accent" />
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft">
              <span>{s.handle}</span>
              <span className="text-ink-faint">·</span>
              <span>{s.niche}</span>
              <span className="text-ink-faint">·</span>
              <span>{s.country.flag} {s.country_label}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ScoreRing score={s.opportunity} size={64} stroke={6} label="OPP" />
            <div className="flex flex-col gap-2">
              <button onClick={() => navigate("report")} className="btn-primary text-sm">
                <Icon name="Sparkles" className="h-4 w-4" /> AI Report
              </button>
              <button
                onClick={() => {
                  setAnalyzed(false);
                  setUrl("");
                }}
                className="btn-ghost text-sm"
              >
                <Icon name="RotateCcw" className="h-4 w-4" /> New scan
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 12 analytics cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
        {cards.map((c, i) => (
          <StatCard key={c.label} icon={c.icon} label={c.label} value={c.value} accent={c.accent} delta={c.delta} index={i} />
        ))}
      </div>

      {/* Results toolbar */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-ink">Similar & Hidden Channels</h2>
          <p className="text-sm text-ink-soft">{results.length} channels match your criteria</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-line bg-black/20 p-1">
            {(["opportunity", "similarity", "subscribers", "growth"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setSortBy(k)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition ${
                  sortBy === k ? "bg-emerald-primary/20 text-emerald-accent" : "text-ink-soft hover:text-ink"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
          <button onClick={() => setFilterOpen(true)} className="btn-ghost text-sm">
            <Icon name="Filter" className="h-4 w-4" /> Filters
            <span className="rounded-md bg-emerald-primary/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-accent">
              {filters.types.length + filters.includeCountries.length}
            </span>
          </button>
        </div>
      </div>

      {/* Results grid */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {gridLoading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : results.map((c, i) => <ChannelCard key={c.id} channel={c} index={i} />)}
      </div>

      {!gridLoading && results.length === 0 && (
        <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl border border-line bg-black/20 py-16 text-center">
          <Icon name="Ghost" className="h-10 w-10 text-ink-faint" />
          <p className="text-sm text-ink-soft">No channels match these filters.</p>
          <button onClick={() => setFilters(DEFAULT_FILTERS)} className="btn-soft">
            <Icon name="RotateCcw" className="h-4 w-4" /> Reset filters
          </button>
        </div>
      )}

      <AnimatePresence>
        {results.length > 0 && !gridLoading && (
          <div className="mt-6 flex justify-center">
            <button onClick={() => toast({ kind: "info", title: "Loading more", message: "Fetching the next batch…" })} className="btn-ghost">
              Load more channels <Icon name="ChevronDown" className="h-4 w-4" />
            </button>
          </div>
        )}
      </AnimatePresence>

      <FilterPanel open={filterOpen} onClose={() => setFilterOpen(false)} filters={filters} setFilters={setFilters} onApply={applyFilters} />

      {/* Floating summary chip */}
      <div className="pointer-events-none fixed bottom-5 left-1/2 z-20 hidden -translate-x-1/2 lg:block">
        <div className="glass-strong pointer-events-auto flex items-center gap-4 rounded-full px-5 py-2.5 shadow-card">
          <span className="flex items-center gap-1.5 text-xs text-ink-soft">
            <Icon name="Signal" className="h-3.5 w-3.5 text-emerald-accent" /> {results.length} results
          </span>
          <span className="h-3 w-px bg-line" />
          <span className="flex items-center gap-1.5 text-xs text-ink-soft">
            <CompetitionBadge level="Low" /> best entry
          </span>
          <button onClick={() => navigate("compare")} className="btn-soft py-1 text-xs">
            <Icon name="GitCompare" className="h-3.5 w-3.5" /> Compare
          </button>
        </div>
      </div>
    </div>
  );
}
