import { between, pick, seeded } from "./utils";

export type Competition = "Low" | "Medium" | "High";

export interface Country {
  name: string;
  flag: string;
  code: string;
}

export const COUNTRIES: Country[] = [
  { name: "United States", flag: "🇺🇸", code: "US" },
  { name: "United Kingdom", flag: "🇬🇧", code: "GB" },
  { name: "Germany", flag: "🇩🇪", code: "DE" },
  { name: "France", flag: "🇫🇷", code: "FR" },
  { name: "Canada", flag: "🇨🇦", code: "CA" },
  { name: "Australia", flag: "🇦🇺", code: "AU" },
  { name: "Netherlands", flag: "🇳🇱", code: "NL" },
  { name: "Sweden", flag: "🇸🇪", code: "SE" },
];

export const CHANNEL_TYPES = [
  "Faceless",
  "Storytelling",
  "Documentary",
  "True Crime",
  "History",
  "Education",
  "Animation",
  "Long Form",
  "Shorts",
] as const;

export type ChannelType = (typeof CHANNEL_TYPES)[number];

const NAME_PARTS_A = [
  "Midnight",
  "Echo",
  "Nova",
  "Quiet",
  "Untold",
  "Hidden",
  "Lucid",
  "Obsidian",
  "Crimson",
  "Silent",
  "Velvet",
  "Nocturne",
  "Ember",
  "Aurora",
  "Cipher",
];
const NAME_PARTS_B = [
  "Chronicles",
  "Archive",
  "Files",
  "Stories",
  "Lab",
  "Theory",
  "Vault",
  "Signal",
  "Dossier",
  "Frame",
  "Reels",
  "Studio",
  "Reports",
  "Diaries",
  "Origins",
];

const RECS = [
  "Rare gap — enter now before saturation hits.",
  "Strong monetization signal with low competition.",
  "High retention niche; format is repeatable.",
  "Audience overlaps 70%+ — steal-worthy topics.",
  "Under-served region, premium RPM potential.",
  "Trending upward for 90 days straight.",
  "Faceless-friendly; scalable with a small team.",
  "Watch closely — momentum is accelerating.",
];

export interface Channel {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  country: Country;
  type: ChannelType;
  subscribers: number;
  avgViews: number;
  totalViews: number;
  videos: number;
  ageYears: number;
  createdDate: string;
  uploadsPerWeek: number;
  lastUpload: string;
  similarity: number;
  opportunity: number;
  growth: number;
  engagement: number;
  competition: Competition;
  rpm: number;
  monetization: number;
  aiConfidence: number;
  recommendation: string;
  spark: number[];
}

const AVATAR_GRADIENTS = [
  "from-emerald-400 to-teal-600",
  "from-teal-400 to-emerald-700",
  "from-lime-400 to-emerald-600",
  "from-cyan-400 to-emerald-600",
  "from-green-400 to-teal-700",
  "from-emerald-300 to-green-700",
];

function makeChannel(seed: number): Channel {
  const rng = seeded(seed * 7919 + 13);
  const name = `${pick(rng, NAME_PARTS_A)} ${pick(rng, NAME_PARTS_B)}`;
  const subscribers = between(rng, 12_000, 4_200_000);
  const avgViews = Math.round(subscribers * (0.05 + rng() * 0.6));
  const videos = between(rng, 40, 900);
  const totalViews = avgViews * videos * (0.7 + rng() * 0.9);
  const ageYears = +(1 + rng() * 8).toFixed(1);
  const created = new Date(Date.now() - ageYears * 365 * 864e5);
  const lastUploadDays = between(rng, 0, 21);
  const compRoll = rng();
  const competition: Competition = compRoll > 0.66 ? "High" : compRoll > 0.33 ? "Medium" : "Low";
  const opportunity = between(rng, 38, 98);
  const spark = Array.from({ length: 12 }, (_, i) => Math.round(40 + i * 3 + rng() * 40));

  return {
    id: `ch_${seed}`,
    name,
    handle: "@" + name.toLowerCase().replace(/\s+/g, ""),
    avatar: AVATAR_GRADIENTS[seed % AVATAR_GRADIENTS.length],
    country: pick(rng, COUNTRIES),
    type: pick(rng, [...CHANNEL_TYPES]),
    subscribers,
    avgViews,
    totalViews: Math.round(totalViews),
    videos,
    ageYears,
    createdDate: created.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
    uploadsPerWeek: +(0.5 + rng() * 6).toFixed(1),
    lastUpload: lastUploadDays === 0 ? "Today" : `${lastUploadDays}d ago`,
    similarity: between(rng, 58, 99),
    opportunity,
    growth: between(rng, 30, 96),
    engagement: +(1.5 + rng() * 9).toFixed(1),
    competition,
    rpm: +(2 + rng() * 16).toFixed(2),
    monetization: between(rng, 45, 98),
    aiConfidence: between(rng, 72, 99),
    recommendation: pick(rng, RECS),
    spark,
  };
}

export const CHANNELS: Channel[] = Array.from({ length: 24 }, (_, i) => makeChannel(i + 1));

export interface SourceChannel {
  name: string;
  handle: string;
  avatar: string;
  niche: string;
  country: Country;
  subscribers: number;
  avgViews: number;
  totalViews: number;
  videos: number;
  uploadsPerWeek: number;
  engagement: number;
  growth: number;
  opportunity: number;
  competition: Competition;
  rpm: number;
  monetization: number;
  aiConfidence: number;
  similarity: number;
  ageYears: number;
  country_label: string;
}

export const SOURCE_CHANNEL: SourceChannel = {
  name: "Untold Chronicles",
  handle: "@untoldchronicles",
  avatar: "from-emerald-400 to-teal-600",
  niche: "Faceless Historical Storytelling",
  country: COUNTRIES[0],
  subscribers: 1_284_000,
  avgViews: 342_000,
  totalViews: 214_600_000,
  videos: 312,
  uploadsPerWeek: 2.5,
  engagement: 7.8,
  growth: 84,
  opportunity: 91,
  competition: "Medium",
  rpm: 9.4,
  monetization: 88,
  aiConfidence: 96,
  similarity: 100,
  ageYears: 3.4,
  country_label: "United States",
};

export interface Niche {
  name: string;
  demand: number;
  competition: Competition;
  rpm: number;
  growth: number;
  channels: number;
  opportunity: number;
}

export const NICHES: Niche[] = [
  { name: "Cold War Espionage", demand: 92, competition: "Low", rpm: 11.2, growth: 78, channels: 42, opportunity: 94 },
  { name: "Deep Sea Mysteries", demand: 88, competition: "Low", rpm: 8.6, growth: 71, channels: 61, opportunity: 89 },
  { name: "Forgotten Empires", demand: 81, competition: "Medium", rpm: 9.9, growth: 64, channels: 120, opportunity: 82 },
  { name: "AI & Future Tech", demand: 96, competition: "High", rpm: 14.3, growth: 88, channels: 540, opportunity: 74 },
  { name: "Unsolved Disappearances", demand: 90, competition: "Medium", rpm: 7.4, growth: 69, channels: 210, opportunity: 80 },
  { name: "Ancient Engineering", demand: 76, competition: "Low", rpm: 8.1, growth: 58, channels: 74, opportunity: 85 },
  { name: "Financial Collapses", demand: 84, competition: "Medium", rpm: 15.6, growth: 73, channels: 160, opportunity: 83 },
  { name: "Space Colonization", demand: 87, competition: "High", rpm: 12.0, growth: 81, channels: 320, opportunity: 71 },
];

export interface Trend {
  topic: string;
  category: string;
  volume: number;
  change: number;
  competition: Competition;
}

export const TRENDS: Trend[] = [
  { topic: "The Chernobyl Divers", category: "History", volume: 1_240_000, change: 342, competition: "Low" },
  { topic: "AI That Predicts Death", category: "Tech", volume: 2_100_000, change: 210, competition: "High" },
  { topic: "The Bank That Vanished", category: "Finance", volume: 880_000, change: 168, competition: "Medium" },
  { topic: "Lost City Beneath Ice", category: "Documentary", volume: 1_540_000, change: 156, competition: "Low" },
  { topic: "Silent Cold Case 1987", category: "True Crime", volume: 990_000, change: 134, competition: "Medium" },
  { topic: "How Rome Really Fell", category: "History", volume: 1_720_000, change: 121, competition: "Medium" },
  { topic: "The Deepest Hole Ever Dug", category: "Science", volume: 1_100_000, change: 98, competition: "Low" },
  { topic: "The Startup That Fooled Everyone", category: "Business", volume: 760_000, change: 87, competition: "Medium" },
];

// ---- Chart datasets -------------------------------------------------------

export const growthSeries = Array.from({ length: 12 }, (_, i) => {
  const rng = seeded(i + 42);
  const month = new Date(2025, i, 1).toLocaleDateString("en-US", { month: "short" });
  return {
    month,
    subscribers: Math.round(180 + i * 92 + rng() * 60),
    views: Math.round(120 + i * 70 + rng() * 90),
  };
});

export const uploadSeries = [
  { day: "Mon", uploads: 8, views: 210 },
  { day: "Tue", uploads: 5, views: 168 },
  { day: "Wed", uploads: 12, views: 320 },
  { day: "Thu", uploads: 7, views: 240 },
  { day: "Fri", uploads: 15, views: 410 },
  { day: "Sat", uploads: 18, views: 520 },
  { day: "Sun", uploads: 11, views: 360 },
];

export const audienceDonut = [
  { name: "United States", value: 38, color: "#10B981" },
  { name: "United Kingdom", value: 21, color: "#34D399" },
  { name: "Germany", value: 16, color: "#22C55E" },
  { name: "Canada", value: 13, color: "#0EA5A3" },
  { name: "Other", value: 12, color: "#334155" },
];

export const radarMetrics = [
  { metric: "Growth", you: 84, market: 62 },
  { metric: "Engagement", you: 78, market: 55 },
  { metric: "Consistency", you: 71, market: 68 },
  { metric: "Monetization", you: 88, market: 60 },
  { metric: "Retention", you: 82, market: 58 },
  { metric: "SEO", you: 69, market: 64 },
];

export interface Project {
  id: string;
  name: string;
  channel: string;
  date: string;
  channels: number;
  opportunity: number;
  status: "Complete" | "Analyzing" | "Draft";
}

export const PROJECTS: Project[] = [
  { id: "p1", name: "Faceless History Expansion", channel: "@untoldchronicles", date: "Jul 18, 2026", channels: 42, opportunity: 91, status: "Complete" },
  { id: "p2", name: "True Crime EU Market", channel: "@silentfiles", date: "Jul 14, 2026", channels: 28, opportunity: 84, status: "Complete" },
  { id: "p3", name: "AI Explainer Niche", channel: "@novatheory", date: "Jul 09, 2026", channels: 61, opportunity: 73, status: "Complete" },
  { id: "p4", name: "Deep Sea Documentary", channel: "@obsidianarchive", date: "Jul 02, 2026", channels: 19, opportunity: 88, status: "Draft" },
];

export interface ExportRow {
  id: string;
  name: string;
  format: "PDF" | "Excel" | "CSV";
  size: string;
  date: string;
  rows: number;
}

export const EXPORTS: ExportRow[] = [
  { id: "e1", name: "Faceless History — Full Report", format: "PDF", size: "4.2 MB", date: "Jul 18, 2026", rows: 42 },
  { id: "e2", name: "Competitor Matrix", format: "Excel", size: "1.1 MB", date: "Jul 15, 2026", rows: 28 },
  { id: "e3", name: "Niche Opportunity Data", format: "CSV", size: "312 KB", date: "Jul 12, 2026", rows: 61 },
  { id: "e4", name: "Trending Topics Snapshot", format: "PDF", size: "2.8 MB", date: "Jul 08, 2026", rows: 24 },
];

export const LOADING_STEPS = [
  "Reading Channel",
  "Understanding Niche",
  "Finding Similar Channels",
  "Filtering Countries",
  "Calculating Opportunity Score",
  "Generating Report",
];

export interface AIReportSection {
  key: string;
  title: string;
  icon: string;
  body: string;
  bullets?: string[];
}

export const AI_REPORT: AIReportSection[] = [
  {
    key: "market",
    title: "Market Overview",
    icon: "Globe",
    body: "The faceless historical storytelling market is entering a second growth wave. Watch-time is up 41% YoY, driven by long-form documentary formats and short-form teaser funnels. The niche remains under-supplied in high-RPM regions.",
    bullets: ["41% YoY watch-time growth", "Median RPM $9.40 in tier-1 regions", "Supply gap widest in EU markets"],
  },
  {
    key: "competition",
    title: "Competition",
    icon: "Swords",
    body: "Competition is moderate. The top 5 channels control ~34% of niche watch-time, leaving a long tail of mid-size channels with repeatable formats. Barriers to entry are low for faceless production.",
    bullets: ["Top 5 hold 34% share", "Long tail is fragmented", "Low production barrier"],
  },
  {
    key: "audience",
    title: "Audience",
    icon: "Users",
    body: "Core audience skews 25–44, English-first, with strong secondary demand in Germany and the Netherlands. Retention peaks on 12–18 minute videos with a cold-open hook.",
    bullets: ["25–44 core demo", "Strong DE / NL secondary", "Peak retention 12–18 min"],
  },
  {
    key: "growth",
    title: "Growth",
    icon: "TrendingUp",
    body: "Modeled 6-month trajectory suggests 2.1x subscriber growth if upload cadence holds at 2–3/week. Shorts funnel can accelerate discovery by an estimated 28%.",
    bullets: ["2.1x projected 6-mo growth", "2–3 uploads/week optimal", "+28% from shorts funnel"],
  },
  {
    key: "weaknesses",
    title: "Weaknesses",
    icon: "AlertTriangle",
    body: "Thumbnail consistency and title curiosity gaps are the biggest leak. Mid-video retention drops around minute 6 — likely a pacing issue in the second act.",
    bullets: ["Inconsistent thumbnails", "Minute-6 retention dip", "Weak second-act pacing"],
  },
  {
    key: "strengths",
    title: "Strengths",
    icon: "Sparkles",
    body: "Narration quality and archival sourcing are top-tier. The channel owns a recognizable visual grade and has above-average returning-viewer rates.",
    bullets: ["Premium narration", "Strong archival sourcing", "High returning-viewer rate"],
  },
];

export const RECOMMENDED_TOPICS = [
  { topic: "The Spy Who Sold the Moon", score: 96, competition: "Low" as Competition },
  { topic: "The City That Sank Overnight", score: 92, competition: "Low" as Competition },
  { topic: "The Heist That Broke a Bank", score: 89, competition: "Medium" as Competition },
  { topic: "The War Fought Underground", score: 87, competition: "Low" as Competition },
  { topic: "The Machine That Predicted 1929", score: 84, competition: "Medium" as Competition },
];
