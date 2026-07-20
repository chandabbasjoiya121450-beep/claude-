import { AnimatePresence, motion } from "framer-motion";
import { CHANNEL_TYPES, COUNTRIES } from "@/lib/data";
import { cn, formatCompact } from "@/lib/utils";
import { Icon } from "./ui/Icon";

export interface Filters {
  minSubs: number;
  maxSubs: number;
  minViews: number;
  maxViews: number;
  minVideos: number;
  maxVideos: number;
  minAge: number;
  maxAge: number;
  uploadFreq: string;
  avgViews: string;
  language: string;
  includeCountries: string[];
  excludeOthers: boolean;
  types: string[];
}

export const DEFAULT_FILTERS: Filters = {
  minSubs: 0,
  maxSubs: 5_000_000,
  minViews: 0,
  maxViews: 3_000_000,
  minVideos: 0,
  maxVideos: 1000,
  minAge: 0,
  maxAge: 10,
  uploadFreq: "Any",
  avgViews: "Any",
  language: "Any",
  includeCountries: ["United States", "United Kingdom"],
  excludeOthers: false,
  types: ["Faceless", "Storytelling", "Documentary", "True Crime", "History", "Education"],
};

const INCLUDE_COUNTRIES = [
  "United States",
  "Germany",
  "France",
  "Australia",
  "United Kingdom",
  "Canada",
  "Europe",
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="label mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}

function NumRange({
  minLabel,
  maxLabel,
  min,
  max,
  onMin,
  onMax,
}: {
  minLabel: string;
  maxLabel: string;
  min: number;
  max: number;
  onMin: (v: number) => void;
  onMax: (v: number) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <div>
        <label className="label mb-1.5 block">{minLabel}</label>
        <input type="number" className="input" value={min} onChange={(e) => onMin(+e.target.value)} />
      </div>
      <div>
        <label className="label mb-1.5 block">{maxLabel}</label>
        <input type="number" className="input" value={max} onChange={(e) => onMax(+e.target.value)} />
      </div>
    </div>
  );
}

export function FilterPanel({
  open,
  onClose,
  filters,
  setFilters,
  onApply,
}: {
  open: boolean;
  onClose: () => void;
  filters: Filters;
  setFilters: (f: Filters) => void;
  onApply: () => void;
}) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => setFilters({ ...filters, [key]: value });

  const toggleArr = (key: "includeCountries" | "types", value: string) => {
    const arr = filters[key];
    set(key, arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value]);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="glass-strong fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col shadow-card sm:right-4 sm:top-4 sm:h-[calc(100%-2rem)] sm:rounded-3xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-2">
                <Icon name="Filter" className="h-5 w-5 text-emerald-accent" />
                <h3 className="text-base font-bold text-ink">Filters</h3>
              </div>
              <button onClick={onClose} className="rounded-lg p-1.5 text-ink-soft hover:bg-bg-hover hover:text-ink">
                <Icon name="X" className="h-5 w-5" />
              </button>
            </div>

            <div className="scroll-thin flex-1 space-y-5 overflow-y-auto px-5 py-5">
              <NumRange
                minLabel="Min Subscribers"
                maxLabel="Max Subscribers"
                min={filters.minSubs}
                max={filters.maxSubs}
                onMin={(v) => set("minSubs", v)}
                onMax={(v) => set("maxSubs", v)}
              />
              <div className="text-center text-[11px] text-ink-faint">
                {formatCompact(filters.minSubs)} – {formatCompact(filters.maxSubs)} subscribers
              </div>
              <NumRange
                minLabel="Min Views"
                maxLabel="Max Views"
                min={filters.minViews}
                max={filters.maxViews}
                onMin={(v) => set("minViews", v)}
                onMax={(v) => set("maxViews", v)}
              />
              <NumRange
                minLabel="Min Videos"
                maxLabel="Max Videos"
                min={filters.minVideos}
                max={filters.maxVideos}
                onMin={(v) => set("minVideos", v)}
                onMax={(v) => set("maxVideos", v)}
              />
              <NumRange
                minLabel="Min Channel Age"
                maxLabel="Max Channel Age"
                min={filters.minAge}
                max={filters.maxAge}
                onMin={(v) => set("minAge", v)}
                onMax={(v) => set("maxAge", v)}
              />

              <div className="grid grid-cols-2 gap-3">
                <Field label="Upload Frequency">
                  <select className="input" value={filters.uploadFreq} onChange={(e) => set("uploadFreq", e.target.value)}>
                    {["Any", "Daily", "3-5 / week", "Weekly", "Bi-weekly"].map((o) => (
                      <option key={o} className="bg-bg-soft">
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Average Views">
                  <select className="input" value={filters.avgViews} onChange={(e) => set("avgViews", e.target.value)}>
                    {["Any", "10K+", "50K+", "100K+", "500K+"].map((o) => (
                      <option key={o} className="bg-bg-soft">
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Language">
                  <select className="input" value={filters.language} onChange={(e) => set("language", e.target.value)}>
                    {["Any", "English", "German", "French", "Spanish"].map((o) => (
                      <option key={o} className="bg-bg-soft">
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Country">
                  <select className="input" defaultValue="Any">
                    {["Any", ...COUNTRIES.map((c) => c.name)].map((o) => (
                      <option key={o} className="bg-bg-soft">
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Include Countries">
                <div className="flex flex-wrap gap-1.5">
                  {INCLUDE_COUNTRIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => toggleArr("includeCountries", c)}
                      className={cn("chip", filters.includeCountries.includes(c) && "chip-active")}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </Field>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-black/20 px-4 py-3">
                <span className="text-sm font-medium text-ink">Exclude all other countries</span>
                <button
                  onClick={() => set("excludeOthers", !filters.excludeOthers)}
                  className={cn(
                    "relative h-6 w-11 rounded-full transition",
                    filters.excludeOthers ? "bg-emerald-primary" : "bg-white/10",
                  )}
                >
                  <motion.span
                    layout
                    className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow"
                    animate={{ left: filters.excludeOthers ? 22 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </label>

              <Field label="Channel Type">
                <div className="flex flex-wrap gap-1.5">
                  {CHANNEL_TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => toggleArr("types", t)}
                      className={cn("chip", filters.types.includes(t) && "chip-active")}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </Field>
            </div>

            <div className="flex items-center gap-3 border-t border-line px-5 py-4">
              <button onClick={() => setFilters(DEFAULT_FILTERS)} className="btn-ghost flex-1">
                <Icon name="RotateCcw" className="h-4 w-4" /> Reset
              </button>
              <button
                onClick={() => {
                  onApply();
                  onClose();
                }}
                className="btn-primary flex-1"
              >
                <Icon name="Check" className="h-4 w-4" /> Apply Filters
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
