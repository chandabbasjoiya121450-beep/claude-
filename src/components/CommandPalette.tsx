import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV } from "@/lib/nav";
import { useApp } from "@/store";
import { Icon } from "./ui/Icon";
import { cn } from "@/lib/utils";

interface Cmd {
  id: string;
  label: string;
  icon: string;
  hint?: string;
  section: string;
  run: () => void;
}

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, navigate, toast, setAnalyzed } = useApp();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Cmd[]>(() => {
    const nav: Cmd[] = NAV.map((n) => ({
      id: `nav-${n.route}`,
      label: n.label,
      icon: n.icon,
      hint: n.hint,
      section: "Navigate",
      run: () => navigate(n.route),
    }));
    const actions: Cmd[] = [
      {
        id: "act-analyze",
        label: "Analyze a new channel",
        icon: "Radar",
        hint: "Start analysis",
        section: "Actions",
        run: () => {
          setAnalyzed(false);
          navigate("finder");
        },
      },
      {
        id: "act-report",
        label: "Open AI Report",
        icon: "Sparkles",
        section: "Actions",
        run: () => navigate("report"),
      },
      {
        id: "act-compare",
        label: "Compare channels",
        icon: "GitCompare",
        section: "Actions",
        run: () => navigate("compare"),
      },
      {
        id: "act-export",
        label: "Export as PDF",
        icon: "FileText",
        section: "Actions",
        run: () => {
          navigate("exports");
          toast({ kind: "success", title: "Export queued", message: "Your PDF is being generated." });
        },
      },
    ];
    return [...actions, ...nav];
  }, [navigate, toast, setAnalyzed]);

  const filtered = useMemo(() => {
    if (!q.trim()) return commands;
    const s = q.toLowerCase();
    return commands.filter((c) => c.label.toLowerCase().includes(s) || c.section.toLowerCase().includes(s));
  }, [q, commands]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(!paletteOpen);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, setPaletteOpen]);

  useEffect(() => {
    if (paletteOpen) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [paletteOpen]);

  useEffect(() => setActive(0), [q]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
    }
  };

  let lastSection = "";

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setPaletteOpen(false)} />
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong relative w-full max-w-xl overflow-hidden rounded-2xl shadow-card"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Icon name="Search" className="h-5 w-5 text-ink-faint" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type a command or search…"
                className="w-full bg-transparent py-4 text-[15px] text-ink outline-none placeholder:text-ink-faint"
              />
              <kbd className="rounded-md border border-line bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-semibold text-ink-faint">
                ESC
              </kbd>
            </div>
            <div className="scroll-thin max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <div className="px-4 py-10 text-center text-sm text-ink-faint">No results for “{q}”</div>
              )}
              {filtered.map((c, i) => {
                const showSection = c.section !== lastSection;
                lastSection = c.section;
                return (
                  <div key={c.id}>
                    {showSection && (
                      <div className="px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-faint">
                        {c.section}
                      </div>
                    )}
                    <button
                      onMouseEnter={() => setActive(i)}
                      onClick={() => c.run()}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition",
                        active === i ? "bg-emerald-primary/15" : "hover:bg-bg-hover",
                      )}
                    >
                      <div
                        className={cn(
                          "grid h-8 w-8 place-items-center rounded-lg",
                          active === i ? "bg-emerald-primary/20 text-emerald-accent" : "bg-white/[0.04] text-ink-soft",
                        )}
                      >
                        <Icon name={c.icon} className="h-4 w-4" />
                      </div>
                      <span className="flex-1 text-sm font-medium text-ink">{c.label}</span>
                      {c.hint && <span className="text-xs text-ink-faint">{c.hint}</span>}
                      {active === i && <Icon name="ArrowRight" className="h-4 w-4 text-emerald-accent" />}
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-[11px] text-ink-faint">
              <span className="flex items-center gap-1"><kbd className="rounded border border-line px-1">↑</kbd><kbd className="rounded border border-line px-1">↓</kbd> navigate</span>
              <span className="flex items-center gap-1"><kbd className="rounded border border-line px-1">↵</kbd> select</span>
              <span className="ml-auto flex items-center gap-1"><Icon name="Sparkles" className="h-3 w-3 text-emerald-accent" /> StoryScope AI</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
