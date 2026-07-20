import type { Route } from "@/store";

export interface NavEntry {
  route: Route;
  label: string;
  icon: string;
  group: "main" | "workspace" | "account";
  hint?: string;
}

export const NAV: NavEntry[] = [
  { route: "dashboard", label: "Dashboard", icon: "LayoutDashboard", group: "main", hint: "Overview & analytics" },
  { route: "finder", label: "Channel Finder", icon: "Radar", group: "main", hint: "Analyze any channel" },
  { route: "competitors", label: "Competitor Search", icon: "Swords", group: "main", hint: "Direct rivals" },
  { route: "niches", label: "Niche Explorer", icon: "Compass", group: "main", hint: "Untapped niches" },
  { route: "hidden", label: "Hidden Channels", icon: "Ghost", group: "main", hint: "Under-the-radar gems" },
  { route: "trending", label: "Trending Topics", icon: "Flame", group: "main", hint: "What's rising now" },
  { route: "opportunity", label: "Opportunity Score", icon: "Target", group: "main", hint: "Scoring engine" },
  { route: "projects", label: "Saved Projects", icon: "FolderKanban", group: "workspace", hint: "Your research" },
  { route: "exports", label: "Exports", icon: "Download", group: "workspace", hint: "PDF · Excel · CSV" },
  { route: "settings", label: "Settings", icon: "Settings", group: "account", hint: "Preferences" },
  { route: "profile", label: "Profile", icon: "UserRound", group: "account", hint: "Your account" },
];
