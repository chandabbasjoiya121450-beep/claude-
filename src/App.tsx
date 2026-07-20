import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AppProvider, useApp, type Route } from "./store";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { CommandPalette } from "./components/CommandPalette";
import { Toaster } from "./components/Toaster";
import { Dashboard } from "./pages/Dashboard";
import { ChannelFinder } from "./pages/ChannelFinder";
import { CompetitorSearch } from "./pages/CompetitorSearch";
import { NicheExplorer } from "./pages/NicheExplorer";
import { HiddenChannels } from "./pages/HiddenChannels";
import { TrendingTopics } from "./pages/TrendingTopics";
import { OpportunityScore } from "./pages/OpportunityScore";
import { SavedProjects } from "./pages/SavedProjects";
import { Exports } from "./pages/Exports";
import { Settings } from "./pages/Settings";
import { Profile } from "./pages/Profile";
import { Compare } from "./pages/Compare";
import { AIReport } from "./pages/AIReport";

const PAGES: Record<Route, () => ReactNode> = {
  dashboard: Dashboard,
  finder: ChannelFinder,
  competitors: CompetitorSearch,
  niches: NicheExplorer,
  hidden: HiddenChannels,
  trending: TrendingTopics,
  opportunity: OpportunityScore,
  projects: SavedProjects,
  exports: Exports,
  settings: Settings,
  profile: Profile,
  compare: Compare,
  report: AIReport,
};

function Shell() {
  const { route } = useApp();
  const [mobileNav, setMobileNav] = useState(false);
  const Page = PAGES[route];

  return (
    <div className="app-canvas flex h-screen overflow-hidden text-ink">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {mobileNav && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNav(false)}
            />
            <motion.div
              className="fixed inset-y-0 left-0 z-50 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <Sidebar onClose={() => setMobileNav(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onMenu={() => setMobileNav(true)} />
        <main id="main-scroll" className="scroll-thin flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={route}
                initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              >
                <Page />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      <CommandPalette />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
