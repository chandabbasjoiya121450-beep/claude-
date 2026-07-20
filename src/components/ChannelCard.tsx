import { motion } from "framer-motion";
import type { Channel } from "@/lib/data";
import { useApp } from "@/store";
import { cn, formatCompact } from "@/lib/utils";
import { Icon } from "./ui/Icon";
import { ScoreRing } from "./ui/ScoreRing";
import { CompetitionBadge } from "./ui/Badge";
import { Sparkline } from "./ui/Sparkline";

function Metric({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-line bg-black/20 px-3 py-2">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-faint">{label}</div>
      <div className="text-sm font-bold text-ink">{value}</div>
      {sub && <div className="text-[10px] text-ink-faint">{sub}</div>}
    </div>
  );
}

export function ChannelCard({ channel, index = 0 }: { channel: Channel; index?: number }) {
  const { saved, toggleSave, compareIds, toggleCompare, navigate, toast } = useApp();
  const isSaved = saved.has(channel.id);
  const inCompare = compareIds.includes(channel.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="card group relative flex flex-col overflow-hidden p-5"
    >
      {/* glow on hover */}
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-emerald-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      {/* Header */}
      <div className="relative flex items-start gap-3">
        <div className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-lg font-black text-[#04120c] shadow-glow", channel.avatar)}>
          {channel.name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-[15px] font-bold text-ink">{channel.name}</h3>
            <Icon name="ShieldCheck" className="h-3.5 w-3.5 shrink-0 text-emerald-accent" />
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-soft">
            <span className="truncate">{channel.handle}</span>
            <span className="text-ink-faint">·</span>
            <span className="inline-flex items-center gap-1">
              {channel.country.flag} {channel.country.name}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-extrabold leading-none text-ink">{formatCompact(channel.subscribers)}</div>
          <div className="text-[10px] uppercase tracking-wider text-ink-faint">subscribers</div>
        </div>
      </div>

      {/* Tags */}
      <div className="relative mt-3 flex flex-wrap items-center gap-1.5">
        <span className="rounded-full border border-line bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-ink-soft">
          {channel.type}
        </span>
        <CompetitionBadge level={channel.competition} />
        <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-accent">
          <Icon name="Sparkles" className="h-3 w-3" /> {channel.similarity}% match
        </span>
      </div>

      {/* Metrics grid */}
      <div className="relative mt-4 grid grid-cols-3 gap-2">
        <Metric label="Avg Views" value={formatCompact(channel.avgViews)} />
        <Metric label="Total Views" value={formatCompact(channel.totalViews)} />
        <Metric label="Videos" value={formatCompact(channel.videos)} />
        <Metric label="Uploads/wk" value={`${channel.uploadsPerWeek}`} />
        <Metric label="Created" value={channel.createdDate} />
        <Metric label="Last Upload" value={channel.lastUpload} />
      </div>

      {/* Scores */}
      <div className="relative mt-4 flex items-center justify-between rounded-2xl border border-line bg-black/20 p-3">
        <div className="flex items-center gap-3">
          <ScoreRing score={channel.opportunity} size={56} stroke={6} label="OPP" />
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs">
              <Icon name="TrendingUp" className="h-3.5 w-3.5 text-emerald-accent" />
              <span className="text-ink-soft">Growth</span>
              <span className="font-bold text-ink">{channel.growth}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Icon name="DollarSign" className="h-3.5 w-3.5 text-state-warning" />
              <span className="text-ink-soft">Est. RPM</span>
              <span className="font-bold text-ink">${channel.rpm}</span>
            </div>
          </div>
        </div>
        <Sparkline data={channel.spark} width={92} height={40} />
      </div>

      {/* AI recommendation */}
      <div className="relative mt-3 flex items-start gap-2 rounded-xl border border-emerald-primary/15 bg-emerald-primary/[0.06] p-3">
        <Icon name="Wand2" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent" />
        <p className="text-xs leading-relaxed text-ink-soft">
          <span className="font-semibold text-emerald-accent">AI · </span>
          {channel.recommendation}
        </p>
      </div>

      {/* Buttons */}
      <div className="relative mt-4 flex items-center gap-2">
        <button
          onClick={() => toast({ kind: "info", title: "Opening channel", message: channel.name })}
          className="btn-primary flex-1 py-2 text-sm"
        >
          <Icon name="ExternalLink" className="h-4 w-4" /> Open
        </button>
        <button
          onClick={() => toggleSave(channel.id, channel.name)}
          className={cn(
            "grid h-10 w-10 place-items-center rounded-xl border transition",
            isSaved
              ? "border-emerald-primary/40 bg-emerald-primary/15 text-emerald-accent"
              : "border-line text-ink-soft hover:bg-bg-hover hover:text-ink",
          )}
          title="Save"
        >
          <Icon name="Bookmark" className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
        </button>
        <button
          onClick={() => {
            toggleCompare(channel.id, channel.name);
            if (compareIds.length >= 1 && !inCompare) navigate("compare");
          }}
          className={cn(
            "grid h-10 w-10 place-items-center rounded-xl border transition",
            inCompare
              ? "border-emerald-primary/40 bg-emerald-primary/15 text-emerald-accent"
              : "border-line text-ink-soft hover:bg-bg-hover hover:text-ink",
          )}
          title="Compare"
        >
          <Icon name="GitCompare" className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
