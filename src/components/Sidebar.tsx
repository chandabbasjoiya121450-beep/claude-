import { motion } from "framer-motion";
import { NAV } from "@/lib/nav";
import { useApp } from "@/store";
import { cn } from "@/lib/utils";
import { Icon } from "./ui/Icon";
import { Progress } from "./ui/Progress";

const GROUP_LABELS: Record<string, string> = {
  main: "Discover",
  workspace: "Workspace",
  account: "Account",
};

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const { route, navigate, credits, saved, pinned } = useApp();
  const groups = ["main", "workspace", "account"] as const;
  const creditPct = (credits / 5000) * 100;

  return (
    <aside className="flex h-full w-[270px] flex-col border-r border-line bg-bg-soft/80 backdrop-blur-2xl">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-emerald-gradient shadow-glow">
          <Icon name="Radar" className="h-5 w-5 text-[#04120c]" strokeWidth={2.4} />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-accent ring-2 ring-bg-soft" />
        </div>
        <div className="leading-tight">
          <div className="text-[15px] font-extrabold tracking-tight text-ink">StoryScope</div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-emerald-accent">AI</div>
        </div>
        {onClose && (
          <button onClick={onClose} className="ml-auto rounded-lg p-1.5 text-ink-soft hover:bg-bg-hover lg:hidden">
            <Icon name="X" className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="scroll-thin flex-1 space-y-6 overflow-y-auto px-3 pb-4">
        {groups.map((g) => (
          <div key={g}>
            <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-faint">
              {GROUP_LABELS[g]}
            </div>
            <div className="space-y-0.5">
              {NAV.filter((n) => n.group === g).map((n) => {
                const active = route === n.route;
                const count =
                  n.route === "projects" ? saved.size : n.route === "hidden" ? pinned.size : undefined;
                return (
                  <button
                    key={n.route}
                    onClick={() => {
                      navigate(n.route);
                      onClose?.();
                    }}
                    className={cn("nav-item w-full", active && "nav-item-active")}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-xl border border-emerald-primary/20 bg-emerald-primary/10"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    {active && (
                      <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-emerald-accent" />
                    )}
                    <Icon
                      name={n.icon}
                      className={cn("relative z-10 h-[18px] w-[18px]", active ? "text-emerald-accent" : "text-ink-faint")}
                    />
                    <span className="relative z-10 flex-1 text-left">{n.label}</span>
                    {count !== undefined && count > 0 && (
                      <span className="relative z-10 rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-bold text-ink-soft">
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Credits card */}
      <div className="p-3">
        <div className="rounded-2xl border border-line bg-gradient-to-br from-emerald-primary/10 to-transparent p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-ink">
              <Icon name="Zap" className="h-3.5 w-3.5 text-emerald-accent" /> Credits
            </span>
            <span className="text-xs font-bold text-emerald-accent">{credits.toLocaleString()}</span>
          </div>
          <Progress value={creditPct} color="#34D399" height={5} />
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[11px] text-ink-faint">Pro plan</span>
            <button
              onClick={() => navigate("settings")}
              className="flex items-center gap-1 text-[11px] font-semibold text-emerald-accent hover:underline"
            >
              Upgrade <Icon name="ArrowUpRight" className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
