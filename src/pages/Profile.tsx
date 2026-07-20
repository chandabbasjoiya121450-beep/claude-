import { motion } from "framer-motion";
import { PageHeader, SectionTitle } from "@/components/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { Sparkline } from "@/components/ui/Sparkline";
import { useApp } from "@/store";

const ACTIVITY = [
  { icon: "Radar", text: "Analyzed Untold Chronicles", time: "2h ago" },
  { icon: "Bookmark", text: "Saved 4 hidden channels", time: "5h ago" },
  { icon: "FileText", text: "Exported Faceless History report", time: "1d ago" },
  { icon: "Flame", text: "Followed “Cold War Espionage” niche", time: "2d ago" },
  { icon: "GitCompare", text: "Compared 2 competitors", time: "3d ago" },
];

export function Profile() {
  const { navigate, saved, pinned } = useApp();

  return (
    <div>
      <PageHeader icon="UserRound" eyebrow="Your account" title="Profile" subtitle="Your StoryScope AI identity, activity, and achievements." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Identity card */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card relative overflow-hidden p-6 text-center">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-emerald-gradient opacity-20" />
          <div className="relative mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-emerald-400 to-teal-600 text-4xl font-black text-[#04120c] shadow-glow-lg">
            C
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-ink">Chand Abbas</h2>
          <p className="text-sm text-ink-soft">chandabbas1520@gmail.com</p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-primary/20 bg-emerald-primary/10 px-3 py-1 text-xs font-bold text-emerald-accent">
            <Icon name="Crown" className="h-3.5 w-3.5" /> Pro Member
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-5">
            {[
              { label: "Projects", value: 12 },
              { label: "Saved", value: saved.size },
              { label: "Pinned", value: pinned.size },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-xl font-extrabold text-ink">{s.value}</div>
                <div className="text-[11px] text-ink-faint">{s.label}</div>
              </div>
            ))}
          </div>
          <button onClick={() => navigate("settings")} className="btn-ghost mt-6 w-full text-sm">
            <Icon name="Settings" className="h-4 w-4" /> Edit profile
          </button>
        </motion.div>

        <div className="space-y-4 lg:col-span-2">
          {/* Usage */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
            <div className="mb-4 flex items-center justify-between">
              <SectionTitle title="Usage this month" icon="TrendingUp" />
              <Sparkline data={[20, 24, 30, 28, 40, 52, 60, 72]} width={140} height={40} />
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Analyses", value: "48", icon: "Radar" },
                { label: "Channels found", value: "1.2K", icon: "Users" },
                { label: "Reports", value: "16", icon: "FileText" },
                { label: "Exports", value: "9", icon: "Download" },
              ].map((k) => (
                <div key={k.label} className="rounded-xl border border-line bg-black/20 p-3">
                  <Icon name={k.icon} className="h-4 w-4 text-emerald-accent" />
                  <div className="mt-2 text-lg font-extrabold text-ink">{k.value}</div>
                  <div className="text-[11px] text-ink-faint">{k.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements + activity */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card p-6">
              <SectionTitle title="Achievements" icon="Trophy" />
              <div className="space-y-2.5">
                {[
                  { icon: "Rocket", label: "Early Adopter", tone: "#34D399" },
                  { icon: "Target", label: "Opportunity Hunter", tone: "#22C55E" },
                  { icon: "Flame", label: "Trend Spotter", tone: "#F59E0B" },
                ].map((a) => (
                  <div key={a.label} className="flex items-center gap-3 rounded-xl border border-line bg-black/20 p-3">
                    <div className="grid h-9 w-9 place-items-center rounded-lg" style={{ backgroundColor: `${a.tone}1f`, color: a.tone }}>
                      <Icon name={a.icon} className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-ink">{a.label}</span>
                    <Icon name="CheckCircle2" className="ml-auto h-4 w-4 text-state-success" />
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-6">
              <SectionTitle title="Recent activity" icon="Clock" />
              <div className="space-y-1">
                {ACTIVITY.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-bg-hover">
                    <div className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-primary/10 text-emerald-accent">
                      <Icon name={a.icon} className="h-4 w-4" />
                    </div>
                    <span className="flex-1 text-sm text-ink-soft">{a.text}</span>
                    <span className="text-[11px] text-ink-faint">{a.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
