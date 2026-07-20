import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  audienceDonut,
  growthSeries,
  radarMetrics,
  uploadSeries,
} from "@/lib/data";
import { formatCompact } from "@/lib/utils";

const tooltipStyle = {
  background: "rgba(12,24,21,0.95)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 14,
  color: "#F8FAFC",
  fontSize: 12,
  boxShadow: "0 20px 50px -20px rgba(0,0,0,0.8)",
} as const;

export function GrowthAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={growthSeries} margin={{ top: 10, right: 8, left: -6, bottom: 0 }}>
        <defs>
          <linearGradient id="gSubs" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34D399" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#34D399" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gViews" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(v) => formatCompact(Number(v) * 1000)} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "rgba(52,211,153,0.3)" }} />
        <Area type="monotone" dataKey="subscribers" stroke="#34D399" strokeWidth={2.5} fill="url(#gSubs)" animationDuration={1400} />
        <Area type="monotone" dataKey="views" stroke="#10B981" strokeWidth={2} fill="url(#gViews)" animationDuration={1600} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ViewsLineChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={uploadSeries} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} width={40} tickFormatter={(v) => `${v}K`} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "rgba(52,211,153,0.3)" }} />
        <Line type="monotone" dataKey="views" stroke="#34D399" strokeWidth={2.5} dot={{ r: 3, fill: "#34D399" }} activeDot={{ r: 5 }} animationDuration={1400} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function UploadBarChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={uploadSeries} margin={{ top: 10, right: 8, left: -14, bottom: 0 }}>
        <defs>
          <linearGradient id="barG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis tickLine={false} axisLine={false} width={30} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(52,211,153,0.06)" }} />
        <Bar dataKey="uploads" fill="url(#barG)" radius={[6, 6, 0, 0]} animationDuration={1200} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function AudienceDonut() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Tooltip contentStyle={tooltipStyle} />
        <Pie
          data={audienceDonut}
          dataKey="value"
          nameKey="name"
          innerRadius={58}
          outerRadius={92}
          paddingAngle={3}
          stroke="none"
          animationDuration={1200}
        >
          {audienceDonut.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Legend
          verticalAlign="middle"
          align="right"
          layout="vertical"
          iconType="circle"
          wrapperStyle={{ fontSize: 12, color: "#94A3B8" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function PerformanceRadar() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={radarMetrics} outerRadius="72%">
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis dataKey="metric" tick={{ fill: "#94A3B8", fontSize: 11 }} />
        <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
        <Radar name="You" dataKey="you" stroke="#34D399" strokeWidth={2} fill="#34D399" fillOpacity={0.35} animationDuration={1400} />
        <Radar name="Market" dataKey="market" stroke="#64748B" strokeWidth={1.5} fill="#64748B" fillOpacity={0.15} animationDuration={1600} />
        <Legend wrapperStyle={{ fontSize: 12, color: "#94A3B8" }} iconType="circle" />
        <Tooltip contentStyle={tooltipStyle} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
