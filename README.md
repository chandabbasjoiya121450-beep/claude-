# StoryScope AI

> Discover hidden YouTube opportunities, competitors, and untapped niches — powered by AI.

A premium, production-grade SaaS front-end built around a **Dark Emerald** design system. StoryScope AI lets a creator paste any YouTube channel URL and instantly surfaces similar channels, hidden gems, niche opportunities, an AI strategy report, and head-to-head comparisons.

![StoryScope AI — Dashboard](docs/dashboard.png)

## ✨ Highlights

- **Dark Emerald aesthetic** — glassmorphism, soft shadows, 18–24px radii, aurora background glows, and a strict emerald palette (no bright colors).
- **13 fully-built views** — Dashboard, Channel Finder, Competitor Search, Niche Explorer, Hidden Channels, Trending Topics, Opportunity Score, Saved Projects, Exports, Settings, Profile, Compare, and the AI Report.
- **Animated analyze flow** — a 6-step scanning sequence (Reading Channel → … → Generating Report) with smooth transitions.
- **Premium result cards** — every card carries logo, country, subscribers, avg/total views, upload cadence, similarity, opportunity/growth scores, competition, estimated RPM, and an AI recommendation.
- **Animated charts** — area, line, bar, donut, and radar (Recharts), all with entrance animations.
- **Command palette (⌘K)**, toast notifications, floating filter panel, empty/loading/error states, and micro-interactions everywhere (Framer Motion).
- **Responsive** — desktop-first, with tablet and mobile layouts and a slide-in sidebar.

## 🎨 Design tokens

| Token | Value |
| --- | --- |
| Background | `#07110E` |
| Secondary background | `#0C1815` |
| Card | `#10231D` |
| Hover | `#143026` |
| Primary emerald | `#10B981` |
| Accent emerald | `#34D399` |
| Success / Warning / Danger | `#22C55E` / `#F59E0B` / `#EF4444` |
| Text primary / secondary | `#F8FAFC` / `#94A3B8` |
| Borders | `rgba(255,255,255,.08)` |

Typography: **Inter**, with a deliberate hierarchy (large headlines, medium cards, small uppercase labels).

## 🧱 Tech stack

- **React 18 + TypeScript**
- **Vite** (build) — plus `vite-plugin-singlefile` for a portable one-file build
- **Tailwind CSS** (custom Dark Emerald theme)
- **Framer Motion** (animations)
- **Recharts** (charts)
- **lucide-react** (icons)

## 🚀 Getting started

```bash
npm install
npm run dev          # start the dev server
npm run build        # type-check + production build → dist/
npm run build:preview # self-contained single-file build → dist-single/index.html
```

Open `dist-single/index.html` directly in a browser to view the whole app with no server.

## 🗂 Structure

```
src/
  App.tsx              # shell: sidebar + topbar + routed pages
  store.tsx            # global state (routing, toasts, saved/pinned/compare, credits)
  index.css            # design system, glass utilities, scrollbars
  lib/
    data.ts            # typed mock data (channels, niches, trends, report)
    nav.ts             # navigation config
    utils.ts           # formatters, seeded RNG, score colors
  components/
    Sidebar, TopBar, CommandPalette, Toaster,
    ChannelCard, StatCard, FilterPanel, LoadingSequence, PageHeader, States,
    ui/ (Icon, ScoreRing, Sparkline, Progress, Badge, AnimatedNumber)
    charts/Charts.tsx  # area / line / bar / donut / radar
  pages/               # the 13 views
```

## 📝 Notes

The data layer is deterministic mock data (seeded) so the UI is stable and demo-ready. Wiring it to a real YouTube/analytics API is a matter of swapping `src/lib/data.ts` for live fetches — the component contracts already match the shape of the data.
