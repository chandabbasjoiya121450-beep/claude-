import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { CompetitionBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/States";
import { CHANNELS, type Channel } from "@/lib/data";
import { cn, formatCompact } from "@/lib/utils";
import { useApp } from "@/store";

type Dir = "high" | "low";

interface Row {
  label: string;
  icon: string;
  get: (c: Channel) => number | string;
  fmt?: (c: Channel) => string;
  better?: Dir;
  raw?: (c: Channel) => number;
}

const ROWS: Row[] = [
  { label: "Subscribers", icon: "Users", get: (c) => c.subscribers, fmt: (c) => formatCompact(c.subscribers), better: "high", raw: (c) => c.subscribers },
  { label: "Total Views", icon: "Eye", get: (c) => c.totalViews, fmt: (c) => formatCompact(c.totalViews), better: "high", raw: (c) => c.totalViews },
  { label: "Average Views", icon: "BarChart3", get: (c) => c.avgViews, fmt: (c) => formatCompact(c.avgViews), better: "high", raw: (c) => c.avgViews },
  { label: "Growth", icon: "TrendingUp", get: (c) => c.growth, fmt: (c) => `${c.growth}/100`, better: "high", raw: (c) => c.growth },
  { label: "Videos", icon: "Layers", get: (c) => c.videos, fmt: (c) => formatCompact(c.videos), better: "high", raw: (c) => c.videos },
  { label: "Country", icon: "MapPin", get: (c) => c.country.name, fmt: (c) => `${c.country.flag} ${c.country.name}` },
  { label: "Upload Frequency", icon: "Calendar", get: (c) => c.uploadsPerWeek, fmt: (c) => `${c.uploadsPerWeek}/wk`, better: "high", raw: (c) => c.uploadsPerWeek },
  { label: "Opportunity", icon: "Target", get: (c) => c.opportunity, fmt: (c) => `${c.opportunity}/100`, better: "high", raw: (c) => c.opportunity },
  { label: "Est. RPM", icon: "DollarSign", get: (c) => c.rpm, fmt: (c) => `$${c.rpm}`, better: "high", raw: (c) => c.rpm },
  { label: "Competition", icon: "Swords", get: (c) => c.competition, fmt: (c) => c.competition, better: "low", raw: (c) => ({ Low: 1, Medium: 2, High: 3 }[c.competition]) },
];

function ChannelHead({ channel, tag }: { channel: Channel; tag: string }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className={cn("grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-xl font-black text-[#04120c] shadow-glow", channel.avatar)}>
        {channel.name.charAt(0)}
      </div>
      <div>
        <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-accent">{tag}</div>
        <div className="text-sm font-bold text-ink">{channel.name}</div>
        <div className="text-xs text-ink-faint">{channel.handle}</div>
      </div>
    </div>
  );
}

export function Compare() {
  const { compareIds, navigate, toggleCompare } = useApp();

  const selected = CHANNELS.filter((c) => compareIds.includes(c.id));
  // Fall back to two illustrative channels so the page is never empty-feeling.
  const a = selected[0] ?? CHANNELS[0];
  const b = selected[1] ?? CHANNELS[3];
  const usingFallback = selected.length < 2;

  const winner = (row: Row): "a" | "b" | null => {
    if (!row.better || !row.raw) return null;
    const av = row.raw(a);
    const bv = row.raw(b);
    if (av === bv) return null;
    if (row.better === "high") return av > bv ? "a" : "b";
    return av < bv ? "a" : "b";
  };

  return (
    <div>
      <PageHeader
        icon="GitCompare"
        eyebrow="Head to head"
        title="Compare Channels"
        subtitle="Line up two channels side by side. Winning metrics are highlighted in emerald."
        actions={
          <button onClick={() => navigate("finder")} className="btn-ghost text-sm">
            <Icon name="Plus" className="h-4 w-4" /> Add from results
          </button>
        }
      />

      {compareIds.length === 0 && (
        <div className="mb-6">
          <EmptyState
            icon="GitCompare"
            title="Pick channels to compare"
            message="Head to the results grid and tap the compare icon on two channels. We've loaded a sample matchup below."
            action={<button onClick={() => navigate("finder")} className="btn-primary"><Icon name="Radar" className="h-4 w-4" /> Go to results</button>}
          />
        </div>
      )}

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
        {/* Heads */}
        <div className="grid grid-cols-[1.2fr_1fr_auto_1fr] items-center gap-4 border-b border-line bg-black/20 px-4 py-5 sm:px-6">
          <div className="hidden sm:block">
            {usingFallback && <span className="rounded-full border border-line px-2.5 py-1 text-[11px] text-ink-faint">Sample matchup</span>}
          </div>
          <ChannelHead channel={a} tag="Channel A" />
          <div className="grid h-10 w-10 place-items-center rounded-full border border-line bg-bg text-xs font-black text-ink-soft">VS</div>
          <ChannelHead channel={b} tag="Channel B" />
        </div>

        {/* Rows */}
        {ROWS.map((row, i) => {
          const w = winner(row);
          return (
            <motion.div
              key={row.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-[1.2fr_1fr_auto_1fr] items-center gap-4 border-b border-line px-4 py-3.5 last:border-0 sm:px-6"
            >
              <div className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                <Icon name={row.icon} className="h-4 w-4 text-ink-faint" />
                <span className="hidden sm:inline">{row.label}</span>
              </div>
              <div
                className={cn(
                  "rounded-xl px-3 py-2 text-center text-sm font-bold transition",
                  w === "a" ? "bg-emerald-primary/15 text-emerald-accent" : "text-ink",
                )}
              >
                {row.label === "Competition" ? <CompetitionBadge level={a.competition} /> : row.fmt ? row.fmt(a) : row.get(a)}
              </div>
              <div className="w-10 text-center">
                {w && <Icon name="ArrowLeft" className={cn("mx-auto h-4 w-4", w === "a" ? "text-emerald-accent" : "rotate-180 text-emerald-accent")} />}
              </div>
              <div
                className={cn(
                  "rounded-xl px-3 py-2 text-center text-sm font-bold transition",
                  w === "b" ? "bg-emerald-primary/15 text-emerald-accent" : "text-ink",
                )}
              >
                {row.label === "Competition" ? <CompetitionBadge level={b.competition} /> : row.fmt ? row.fmt(b) : row.get(b)}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {selected.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-ink-faint">In comparison:</span>
          {selected.map((c) => (
            <button key={c.id} onClick={() => toggleCompare(c.id, c.name)} className="chip chip-active">
              {c.name} <Icon name="X" className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
