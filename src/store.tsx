import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Route =
  | "dashboard"
  | "finder"
  | "competitors"
  | "niches"
  | "hidden"
  | "trending"
  | "opportunity"
  | "projects"
  | "exports"
  | "settings"
  | "profile"
  | "compare"
  | "report";

export type ToastKind = "success" | "error" | "info" | "warning";

export interface Toast {
  id: number;
  kind: ToastKind;
  title: string;
  message?: string;
}

interface AppState {
  route: Route;
  navigate: (r: Route) => void;

  paletteOpen: boolean;
  setPaletteOpen: (v: boolean) => void;

  analyzed: boolean;
  setAnalyzed: (v: boolean) => void;

  credits: number;
  spendCredit: () => void;

  saved: Set<string>;
  toggleSave: (id: string, name?: string) => void;

  pinned: Set<string>;
  togglePin: (id: string, name?: string) => void;

  compareIds: string[];
  toggleCompare: (id: string, name?: string) => void;

  toasts: Toast[];
  toast: (t: Omit<Toast, "id">) => void;
  dismissToast: (id: number) => void;
}

const Ctx = createContext<AppState | null>(null);

let toastId = 0;

export function AppProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>("dashboard");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [credits, setCredits] = useState(2450);
  const [saved, setSaved] = useState<Set<string>>(new Set(["ch_1", "ch_4"]));
  const [pinned, setPinned] = useState<Set<string>>(new Set(["ch_2"]));
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (t: Omit<Toast, "id">) => {
      const id = ++toastId;
      setToasts((prev) => [...prev, { ...t, id }]);
      setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast],
  );

  const navigate = useCallback((r: Route) => {
    setRoute(r);
    setPaletteOpen(false);
    const scroller = document.getElementById("main-scroll");
    if (scroller) scroller.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const spendCredit = useCallback(() => setCredits((c) => Math.max(0, c - 25)), []);

  const toggleSave = useCallback(
    (id: string, name?: string) => {
      setSaved((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          toast({ kind: "info", title: "Removed from saved", message: name });
        } else {
          next.add(id);
          toast({ kind: "success", title: "Saved to project", message: name });
        }
        return next;
      });
    },
    [toast],
  );

  const togglePin = useCallback(
    (id: string, name?: string) => {
      setPinned((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else {
          next.add(id);
          toast({ kind: "success", title: "Pinned channel", message: name });
        }
        return next;
      });
    },
    [toast],
  );

  const toggleCompare = useCallback(
    (id: string, name?: string) => {
      setCompareIds((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id);
        if (prev.length >= 2) {
          toast({ kind: "warning", title: "Compare is full", message: "Remove one channel first." });
          return prev;
        }
        const next = [...prev, id];
        toast({ kind: "info", title: "Added to compare", message: name });
        return next;
      });
    },
    [toast],
  );

  const value = useMemo<AppState>(
    () => ({
      route,
      navigate,
      paletteOpen,
      setPaletteOpen,
      analyzed,
      setAnalyzed,
      credits,
      spendCredit,
      saved,
      toggleSave,
      pinned,
      togglePin,
      compareIds,
      toggleCompare,
      toasts,
      toast,
      dismissToast,
    }),
    [
      route,
      navigate,
      paletteOpen,
      analyzed,
      credits,
      spendCredit,
      saved,
      toggleSave,
      pinned,
      togglePin,
      compareIds,
      toggleCompare,
      toasts,
      toast,
      dismissToast,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
