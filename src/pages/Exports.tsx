import { motion } from "framer-motion";
import { PageHeader, SectionTitle } from "@/components/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { EXPORTS } from "@/lib/data";
import { useApp } from "@/store";

const FORMATS = [
  { id: "PDF", label: "Export PDF", desc: "Polished, presentation-ready report", icon: "FileText", accent: "#EF4444" },
  { id: "Excel", label: "Export Excel", desc: "Full data with formulas & pivots", icon: "FileSpreadsheet", accent: "#22C55E" },
  { id: "CSV", label: "Export CSV", desc: "Raw rows for your own pipeline", icon: "Download", accent: "#34D399" },
] as const;

const FORMAT_ICON: Record<string, string> = { PDF: "FileText", Excel: "FileSpreadsheet", CSV: "Download" };
const FORMAT_COLOR: Record<string, string> = { PDF: "#EF4444", Excel: "#22C55E", CSV: "#34D399" };

export function Exports() {
  const { toast } = useApp();

  const doExport = (fmt: string) => {
    toast({ kind: "info", title: `Preparing ${fmt}`, message: "Building your export…" });
    setTimeout(() => toast({ kind: "success", title: `${fmt} ready`, message: "Download started." }), 1200);
  };

  return (
    <div>
      <PageHeader
        icon="Download"
        eyebrow="Take it with you"
        title="Exports"
        subtitle="Turn any analysis into a shareable report or raw dataset in one click."
      />

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {FORMATS.map((f, i) => (
          <motion.button
            key={f.id}
            onClick={() => doExport(f.id)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className="card group relative overflow-hidden p-6 text-left"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition group-hover:opacity-60" style={{ background: f.accent }} />
            <div className="grid h-12 w-12 place-items-center rounded-2xl border border-line" style={{ backgroundColor: `${f.accent}14`, color: f.accent }}>
              <Icon name={f.icon} className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-ink">{f.label}</h3>
            <p className="mt-1 text-sm text-ink-soft">{f.desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-accent">
              Generate <Icon name="ArrowRight" className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </motion.button>
        ))}
      </div>

      <SectionTitle title="Export History" icon="Clock" />
      <div className="card overflow-hidden">
        <div className="hidden grid-cols-12 gap-4 border-b border-line px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-ink-faint sm:grid">
          <span className="col-span-6">Name</span>
          <span className="col-span-2">Format</span>
          <span className="col-span-2">Rows</span>
          <span className="col-span-2 text-right">Date</span>
        </div>
        {EXPORTS.map((e, i) => (
          <motion.div
            key={e.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="grid grid-cols-1 gap-2 border-b border-line px-5 py-3.5 transition hover:bg-bg-hover last:border-0 sm:grid-cols-12 sm:items-center sm:gap-4"
          >
            <div className="col-span-6 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg border border-line" style={{ backgroundColor: `${FORMAT_COLOR[e.format]}14`, color: FORMAT_COLOR[e.format] }}>
                <Icon name={FORMAT_ICON[e.format]} className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-medium text-ink">{e.name}</div>
                <div className="text-xs text-ink-faint">{e.size}</div>
              </div>
            </div>
            <div className="col-span-2 text-xs font-semibold text-ink-soft">{e.format}</div>
            <div className="col-span-2 text-xs text-ink-soft">{e.rows} rows</div>
            <div className="col-span-2 flex items-center justify-between sm:justify-end sm:gap-3">
              <span className="text-xs text-ink-faint">{e.date}</span>
              <button onClick={() => doExport(e.format)} className="grid h-8 w-8 place-items-center rounded-lg text-ink-faint hover:bg-bg-hover hover:text-emerald-accent">
                <Icon name="Download" className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
