import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  PlusIcon,
  RefreshCwIcon,
  ExternalLinkIcon,
  EyeIcon,
  SquarePenIcon,
  FileTextIcon,
  SunIcon,
  ShieldCheckIcon,
  BriefcaseIcon,
  StarIcon,
  CameraIcon,
  SettingsIcon,
  HouseIcon,
} from "@animateicons/react/lucide";
import {
  FiTrendingUp,
  FiCheckCircle,
  FiLayers,
  FiArrowUpRight,
  FiGlobe,
  FiZap,
} from "react-icons/fi";
import { useStore } from "../../utils/context";
import { WEBSITE_URL } from "../../utils/constant";
import cx from "../../utils/tailwind-merge";
import PagePreviewModal from "../all-pages/components/page-preview-modal";
import { fetchDashboardData, formatRelativeDate } from "./helper";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-[#0e133e] border border-[#273377] text-white px-3 py-2 shadow-xl text-xs">
      {label && <div className="font-bold text-amber-300 mb-1">{label}</div>}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-slate-300">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: entry.color || entry.payload?.fill || "#f59e0b" }}
            />
            {entry.name}
          </span>
          <span className="font-extrabold text-white">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

const QUICK_ACTIONS = [
  {
    label: "All Pages",
    sub: "View & preview",
    path: "/admin/pages",
    icon: FileTextIcon,
    accent: "from-[#f97316] via-[#f59e0b] to-[#ffbe18]",
    featured: true,
  },
  {
    label: "Edit Home",
    sub: "Hero & sections",
    path: "/admin/home",
    icon: HouseIcon,
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    label: "Products & Services",
    sub: "Manage catalog",
    path: "/admin/products",
    icon: SunIcon,
    color: "text-amber-500 bg-amber-500/10",
  },
  {
    label: "Blogs",
    sub: "Write articles",
    path: "/admin/blogs",
    icon: FileTextIcon,
    color: "text-purple-500 bg-purple-500/10",
  },
  {
    label: "Portfolio",
    sub: "Case studies",
    path: "/admin/portfolio",
    icon: BriefcaseIcon,
    color: "text-emerald-500 bg-emerald-500/10",
  },
  {
    label: "SEO & Settings",
    sub: "Branding & meta",
    path: "/admin/settings",
    icon: SettingsIcon,
    color: "text-rose-500 bg-rose-500/10",
  },
];

export default function Dashboard() {
  const router = useRouter();
  const { currentUser } = useStore();

  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [chartMode, setChartMode] = useState("total"); // total | updates
  const [previewPage, setPreviewPage] = useState(null);

  const loadData = useCallback(async (isManual = false) => {
    if (isManual) setIsRefreshing(true);
    else setIsLoading(true);
    try {
      const result = await fetchDashboardData();
      setData(result);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData(false);
  }, [loadData]);

  const roleLabel = (currentUser?.role || "SUPER_ADMIN").replace(/_/g, " ");

  const readinessData = [
    { name: "Ready", value: data?.readinessScore || 0, fill: "#10b981" },
    { name: "Remaining", value: Math.max(0, 100 - (data?.readinessScore || 0)), fill: "#e2e8f0" },
  ];

  const publishStatusData = [
    { name: "Published", value: data?.publishedPages || 0, fill: "#10b981" },
    { name: "Hidden", value: data?.hiddenPages || 0, fill: "#f59e0b" },
  ];

  const kpiCards = [
    {
      label: "Products & Services",
      value: data?.productsCount ?? "—",
      meta: "Active in catalog",
      icon: SunIcon,
      accent: "bg-amber-500/10 text-amber-500",
      dot: "#f59e0b",
      path: "/admin/products",
    },
    {
      label: "Industries",
      value: data?.schemesCount ?? "—",
      meta: "Dynamic slug pages",
      icon: ShieldCheckIcon,
      accent: "bg-cyan-500/10 text-cyan-500",
      dot: "#06b6d4",
      path: "/admin/schemes",
    },
    {
      label: "Portfolio Projects",
      value: data?.portfoliosCount ?? "—",
      meta: "Case studies live",
      icon: BriefcaseIcon,
      accent: "bg-purple-500/10 text-purple-500",
      dot: "#8b5cf6",
      path: "/admin/portfolio",
    },
    {
      label: "Blogs & Articles",
      value: data?.blogsCount ?? "—",
      meta: "Published posts",
      icon: FileTextIcon,
      accent: "bg-orange-500/10 text-orange-500",
      dot: "#f97316",
      path: "/admin/blogs",
    },
  ];

  return (
    <div className="space-y-5">
      {/* 1. EXECUTIVE COMMAND BANNER (#1) */}
      <div
        className="relative overflow-hidden rounded-3xl p-5 sm:p-7 text-white shadow-xl"
        style={{
          background: "linear-gradient(135deg, #0e133e 0%, #17205e 55%, #0c1033 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #ffbe18 0%, #f97316 50%, transparent 70%)" }}
        />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live CMS Synced
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/30">
                {roleLabel}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {currentUser?.name || "Admin"}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300">
              {isLoading ? (
                "Fetching live website statistics from database..."
              ) : (
                <>
                  <strong className="text-white">{data?.publishedPages || 0}</strong> pages published live •{" "}
                  <strong className="text-white">{data?.productsCount || 0}</strong> services •{" "}
                  <strong className="text-white">{data?.blogsCount || 0}</strong> blogs •{" "}
                  <strong className="text-white">{data?.portfoliosCount || 0}</strong> case studies •{" "}
                  <strong className="text-white">{data?.testimonialsCount || 0}</strong> client reviews
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => loadData(true)}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCwIcon size={14} className={isRefreshing ? "animate-spin" : ""} />
              <span>{isRefreshing ? "Syncing..." : "Refresh"}</span>
            </button>

            <a
              href={WEBSITE_URL || "/"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
            >
              <FiGlobe size={14} />
              <span>Live Site</span>
              <ExternalLinkIcon size={12} />
            </a>

            <button
              type="button"
              onClick={() => router.push("/admin/pages")}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white shadow-lg shadow-orange-500/30 hover:opacity-95 transition-opacity cursor-pointer"
            >
              <PlusIcon size={15} />
              <span>Manage All Pages</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. BENTO GRID SHOWCASE (#3) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Feature Bento: Total Content + Interactive Growth Area Chart */}
        <div
          className="lg:col-span-7 rounded-3xl p-5 sm:p-6 text-white flex flex-col justify-between shadow-lg relative overflow-hidden"
          style={{
            background: "linear-gradient(155deg, #0b1033 0%, #141c52 100%)",
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <FiTrendingUp size={13} />
                Content & Activity Growth
              </div>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {isLoading ? "—" : data?.totalContentItems ?? 0}
                </span>
                <span className="text-xs font-semibold text-slate-300">
                  Total live CMS items
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl shrink-0">
              <button
                type="button"
                onClick={() => setChartMode("total")}
                className={cx(
                  "px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer",
                  chartMode === "total"
                    ? "bg-amber-500 text-slate-950"
                    : "text-slate-300 hover:text-white"
                )}
              >
                Total Growth
              </button>
              <button
                type="button"
                onClick={() => setChartMode("updates")}
                className={cx(
                  "px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer",
                  chartMode === "updates"
                    ? "bg-amber-500 text-slate-950"
                    : "text-slate-300 hover:text-white"
                )}
              >
                Monthly Edits
              </button>
            </div>
          </div>

          <div className="w-full h-[210px] sm:h-[230px]">
            {isLoading ? (
              <div className="w-full h-full rounded-2xl bg-white/5 animate-pulse" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={data?.monthlyActivity || []}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="mabrixAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ffbe18" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey={chartMode}
                    name={chartMode === "total" ? "Total Items" : "Updates"}
                    stroke="#ffbe18"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#mabrixAreaGrad)"
                    activeDot={{ r: 6, fill: "#ffbe18", stroke: "#0e133e", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Right Bento Stack */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {/* Featured Action Card */}
          <button
            type="button"
            onClick={() => router.push("/admin/pages")}
            className="text-left rounded-3xl p-5 text-white bg-gradient-to-br from-[#f97316] via-[#f59e0b] to-[#ffbe18] shadow-lg shadow-orange-500/20 flex flex-col justify-between hover:scale-[1.01] transition-transform cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                <FiZap size={19} />
              </span>
              <FiArrowUpRight size={19} className="opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="mt-6">
              <div className="text-[11px] font-bold uppercase tracking-wider opacity-90">
                Quick Launch
              </div>
              <div className="text-lg font-extrabold leading-tight mt-0.5">
                All Pages & Preview
              </div>
            </div>
          </button>

          {/* Live Pages Bento Tile */}
          <div
            onClick={() => router.push("/admin/pages")}
            className="rounded-3xl p-5 bg-[var(--panel)] border border-[var(--border)] shadow-xs flex flex-col justify-between hover:border-amber-400/60 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <FiCheckCircle size={19} />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                Live
              </span>
            </div>
            <div className="mt-6">
              <div className="text-3xl font-extrabold text-[var(--text-1)] leading-none">
                {isLoading ? "—" : `${data?.publishedPages || 0}/${data?.allPages?.length || 0}`}
              </div>
              <div className="text-xs font-semibold text-[var(--text-2)] mt-1">
                Pages published ({data?.customPagesCount || 0} custom)
              </div>
            </div>
          </div>

          {/* Wide SEO & CMS Readiness Donut Bento */}
          <div className="col-span-2 rounded-3xl p-5 bg-[var(--panel)] border border-[var(--border)] shadow-xs flex flex-col sm:flex-row items-center gap-4">
            <div className="relative w-28 h-28 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={readinessData}
                    dataKey="value"
                    innerRadius={36}
                    outerRadius={48}
                    startAngle={90}
                    endAngle={-270}
                    strokeWidth={0}
                  >
                    {readinessData.map((entry, idx) => (
                      <Cell key={idx} fill={idx === 1 ? "rgba(148,163,184,0.2)" : entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold text-[var(--text-1)]">
                  {isLoading ? "—" : `${data?.readinessScore || 0}%`}
                </span>
                <span className="text-[9px] font-bold uppercase text-[var(--text-2)]">Ready</span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-extrabold text-[var(--text-1)]">
                    SEO & Brand Health
                  </div>
                  <div className="text-[11px] text-[var(--text-2)]">
                    {data?.pagesWithSeo || 0} of {data?.allPages?.length || 0} pages have SEO tags
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => router.push("/admin/settings")}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25 cursor-pointer shrink-0"
                >
                  Optimize
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {(data?.seoChecklist || []).map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-2)]">
                    <span
                      className={cx(
                        "w-2 h-2 rounded-full shrink-0",
                        item.ok ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-600"
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. FOUR EXECUTIVE KPI CARDS (#1) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => router.push(card.path)}
              className="text-left rounded-2xl bg-[var(--panel)] border border-[var(--border)] p-4 sm:p-5 shadow-xs hover:border-amber-400/70 hover:-translate-y-0.5 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div className={cx("w-10 h-10 rounded-xl flex items-center justify-center", card.accent)}>
                  <Icon size={19} />
                </div>
                <FiArrowUpRight
                  size={16}
                  className="text-slate-400 group-hover:text-amber-500 transition-colors"
                />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text-1)] mt-4 leading-none">
                {isLoading ? "—" : card.value}
              </div>
              <div className="text-xs font-bold text-[var(--text-1)] mt-2">{card.label}</div>
              <div className="text-[11px] text-[var(--text-2)] mt-0.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: card.dot }} />
                {card.meta}
              </div>
            </button>
          );
        })}
      </div>

      {/* 4. QUICK ACTIONS STRIP (#1 + #3) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[var(--text-1)] flex items-center gap-2">
            <FiZap size={15} className="text-amber-500" />
            Quick Actions
          </h2>
          <span className="text-[11px] font-medium text-[var(--text-2)]">
            One-click access to frequent CMS tasks
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                type="button"
                onClick={() => router.push(action.path)}
                className={cx(
                  "rounded-2xl p-3.5 text-left transition-all cursor-pointer flex flex-col gap-2.5 hover:-translate-y-0.5",
                  action.featured
                    ? `bg-gradient-to-br ${action.accent} text-white shadow-md shadow-orange-500/20`
                    : "bg-[var(--panel)] border border-[var(--border)] hover:border-amber-400/70"
                )}
              >
                <div
                  className={cx(
                    "w-9 h-9 rounded-xl flex items-center justify-center",
                    action.featured ? "bg-white/20 text-white" : action.color
                  )}
                >
                  <Icon size={17} />
                </div>
                <div>
                  <div
                    className={cx(
                      "text-xs font-extrabold",
                      action.featured ? "text-white" : "text-[var(--text-1)]"
                    )}
                  >
                    {action.label}
                  </div>
                  <div
                    className={cx(
                      "text-[11px] mt-0.5",
                      action.featured ? "text-white/85" : "text-[var(--text-2)]"
                    )}
                  >
                    {action.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. ANALYTICS GRAPHS ROW (#1 + #3) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Content Distribution Bar Chart */}
        <div className="lg:col-span-7 rounded-2xl bg-[var(--panel)] border border-[var(--border)] p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-extrabold text-[var(--text-1)] flex items-center gap-2">
                <FiLayers size={15} className="text-amber-500" />
                Content Distribution by Module
              </h2>
              <p className="text-[11px] text-[var(--text-2)] mt-0.5">
                Live record counts across every PostgreSQL CMS table
              </p>
            </div>
          </div>

          <div className="w-full h-[250px]">
            {isLoading ? (
              <div className="w-full h-full rounded-xl bg-[var(--panel-2)] animate-pulse" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data?.contentDistribution || []}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid stroke="rgba(148,163,184,0.18)" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(245,158,11,0.08)" }} />
                  <Bar dataKey="count" name="Items" radius={[8, 8, 0, 0]} maxBarSize={44}>
                    {(data?.contentDistribution || []).map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Media & Page Status Breakdown */}
        <div className="lg:col-span-5 rounded-2xl bg-[var(--panel)] border border-[var(--border)] p-5 shadow-xs flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-sm font-extrabold text-[var(--text-1)]">
              Publishing & Media Breakdown
            </h2>
            <p className="text-[11px] text-[var(--text-2)] mt-0.5">
              Live page visibility and gallery assets
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative w-32 h-32 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={publishStatusData}
                    dataKey="value"
                    innerRadius={40}
                    outerRadius={56}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {publishStatusData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-extrabold text-[var(--text-1)]">
                  {isLoading ? "—" : data?.allPages?.length || 0}
                </span>
                <span className="text-[9px] font-bold uppercase text-[var(--text-2)]">Pages</span>
              </div>
            </div>

            <div className="flex-1 space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--panel-2)]">
                <span className="flex items-center gap-2 font-semibold text-[var(--text-1)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Published Live
                </span>
                <span className="font-extrabold text-[var(--text-1)]">
                  {data?.publishedPages || 0}
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--panel-2)]">
                <span className="flex items-center gap-2 font-semibold text-[var(--text-1)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  Hidden / Draft
                </span>
                <span className="font-extrabold text-[var(--text-1)]">
                  {data?.hiddenPages || 0}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--border-soft)]">
            <button
              type="button"
              onClick={() => router.push("/admin/capturing-moments")}
              className="p-3 rounded-xl bg-[var(--panel-2)] hover:bg-amber-500/10 transition-colors flex items-center gap-2.5 cursor-pointer text-left"
            >
              <span className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-500 flex items-center justify-center">
                <CameraIcon size={15} />
              </span>
              <div>
                <div className="text-sm font-extrabold text-[var(--text-1)]">
                  {data?.momentsCount || 0}
                </div>
                <div className="text-[10px] font-semibold text-[var(--text-2)]">
                  {data?.photosCount || 0} photos • {data?.videosCount || 0} videos
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => router.push("/admin/testimonials")}
              className="p-3 rounded-xl bg-[var(--panel-2)] hover:bg-amber-500/10 transition-colors flex items-center gap-2.5 cursor-pointer text-left"
            >
              <span className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <StarIcon size={15} />
              </span>
              <div>
                <div className="text-sm font-extrabold text-[var(--text-1)]">
                  {data?.testimonialsCount || 0}
                </div>
                <div className="text-[10px] font-semibold text-[var(--text-2)]">
                  Client reviews live
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* 6. RECENTLY UPDATED PAGES TABLE WITH LIVE PREVIEW (#1) */}
      <div className="rounded-2xl bg-[var(--panel)] border border-[var(--border)] overflow-hidden shadow-xs">
        <div className="px-5 py-4 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-extrabold text-[var(--text-1)]">
              Recently Updated Pages
            </h2>
            <p className="text-[11px] text-[var(--text-2)]">
              Preview live layouts or jump straight into editing
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/admin/pages")}
            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer self-start sm:self-auto"
          >
            View All {data?.allPages?.length || 0} Pages →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--panel-2)] border-b border-[var(--border)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-2)]">
                <th className="py-3 px-5">Page</th>
                <th className="py-3 px-4 hidden md:table-cell">URL</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 hidden sm:table-cell">Updated</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-soft)]">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-xs text-[var(--text-2)]">
                    Loading recent updates...
                  </td>
                </tr>
              ) : (
                (data?.recentlyUpdatedPages || []).map((page) => (
                  <tr
                    key={`${page.type}-${page.pageKey}`}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-3 px-5">
                      <span className="text-sm font-bold text-[var(--text-1)]">
                        {page.title}
                      </span>
                      <span className="ml-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                        {page.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      <a
                        href={page.livePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {page.livePath}
                      </a>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={cx(
                          "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase",
                          page.isVisible
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        )}
                      >
                        <span
                          className={cx(
                            "w-1.5 h-1.5 rounded-full",
                            page.isVisible ? "bg-emerald-500" : "bg-amber-500"
                          )}
                        />
                        {page.isVisible ? "Published" : "Hidden"}
                      </span>
                    </td>
                    <td className="py-3 px-4 hidden sm:table-cell text-xs text-[var(--text-2)]">
                      {formatRelativeDate(page.updatedAt)}
                    </td>
                    <td className="py-3 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewPage(page)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border border-[var(--border)] text-[var(--text-1)] hover:border-amber-400 hover:text-amber-500 transition-colors cursor-pointer"
                        >
                          <EyeIcon size={13} />
                          <span className="hidden sm:inline">Preview</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => router.push(page.adminPath || "/admin/pages")}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-[#f97316] via-[#f59e0b] to-[#ffbe18] text-white cursor-pointer"
                        >
                          <SquarePenIcon size={13} />
                          <span>Edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Smooth Live Preview Modal */}
      {previewPage && (
        <PagePreviewModal
          page={previewPage}
          onClose={() => setPreviewPage(null)}
          onEdit={(p) => router.push(p.adminPath || "/admin/pages")}
        />
      )}
    </div>
  );
}
