import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { ChannelCard } from "@/components/ChannelCard";
import { EmptyState } from "@/components/States";
import { Icon } from "@/components/ui/Icon";
import { CHANNELS } from "@/lib/data";
import { useApp } from "@/store";

export function HiddenChannels() {
  const { pinned, navigate } = useApp();

  // "Hidden gems": low competition, smaller channels, high opportunity
  const hidden = CHANNELS.filter((c) => c.competition === "Low" && c.subscribers < 1_500_000 && c.opportunity > 60).sort(
    (a, b) => b.opportunity - a.opportunity,
  );

  const pinnedChannels = CHANNELS.filter((c) => pinned.has(c.id));

  return (
    <div>
      <PageHeader
        icon="Ghost"
        eyebrow="Under the radar"
        title="Hidden Channels"
        subtitle="Fast-growing channels with low competition that most creators haven't found yet."
        actions={
          <button onClick={() => navigate("finder")} className="btn-primary text-sm">
            <Icon name="Radar" className="h-4 w-4" /> Scan for more
          </button>
        }
      />

      {pinnedChannels.length > 0 && (
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <Icon name="Pin" className="h-4 w-4 text-emerald-accent" />
            <h2 className="text-base font-bold text-ink">Pinned</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {pinnedChannels.map((c, i) => (
              <ChannelCard key={c.id} channel={c} index={i} />
            ))}
          </div>
        </div>
      )}

      <div className="mb-3 flex items-center gap-2">
        <Icon name="Ghost" className="h-4 w-4 text-emerald-accent" />
        <h2 className="text-base font-bold text-ink">Discovered gems</h2>
        <span className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[11px] font-bold text-ink-soft">{hidden.length}</span>
      </div>

      {hidden.length === 0 ? (
        <EmptyState
          icon="Ghost"
          title="No hidden channels yet"
          message="Run an analysis to let StoryScope AI surface low-competition channels for your niche."
          action={
            <button onClick={() => navigate("finder")} className="btn-primary">
              <Icon name="Radar" className="h-4 w-4" /> Start scanning
            </button>
          }
        />
      ) : (
        <motion.div layout className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {hidden.map((c, i) => (
            <ChannelCard key={c.id} channel={c} index={i} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
