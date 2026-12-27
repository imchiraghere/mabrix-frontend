import Button from "../../../components/button";
import { WEBSITE_URL } from "../../../utils/constant";
import { getInitialGlobalSeo, isSeoValueValid } from "../helper";
import {
  CircleCheckIcon,
  CircleAlertIcon,
  ExternalLinkIcon,
  GlobeIcon,
  ChartColumnIcon,
  LinkIcon,
  Building2Icon,
  BotIcon,
} from "@animateicons/react/lucide";

function StatusPill({ active, activeLabel = "Configured", inactiveLabel = "Not Set" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ${
        active
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
          : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700"
      }`}
    >
      {active ? <CircleCheckIcon size={12} /> : <CircleAlertIcon size={12} />}
      {active ? activeLabel : inactiveLabel}
    </span>
  );
}

function MetricCard({ icon: Icon, title, badge, children }) {
  return (
    <div className="p-4 rounded-2xl bg-slate-50/80 dark:bg-[#101438]/70 border border-slate-200/90 dark:border-slate-800 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/25 flex items-center justify-center shrink-0">
            <Icon size={15} />
          </div>
          <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
            {title}
          </h5>
        </div>
        {badge}
      </div>
      <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">{children}</div>
    </div>
  );
}

export default function PreviewSeo({ seoData, companyData }) {
  const cfg = getInitialGlobalSeo(seoData, companyData);
  const { global: g, crawling: c, analytics: a, utm: u, schema: s, company: co } = cfg;

  const analyticsFields = ["ga4MeasurementId", "gtmId", "metaPixelId", "clarityId"];
  const hasInvalidAnalytics = analyticsFields.some((field) => !isSeoValueValid("analytics", field, a[field]));
  const hasAnalytics = !hasInvalidAnalytics && analyticsFields.some((field) => a[field]);
  const isVerified = (field) => Boolean(g[field]) && isSeoValueValid("global", field, g[field]);
  const baseUrl = (g.canonicalBase || WEBSITE_URL).replace(/\/+$/, "");

  return (
    <div className="p-4 sm:p-5 bg-white dark:bg-[#0c102c] space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        <MetricCard
          icon={GlobeIcon}
          title="Global Meta & Canonical"
          badge={<StatusPill active={Boolean(g.canonicalBase && g.defaultTitle)} activeLabel="Active" />}
        >
          <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">
            {g.defaultTitle || "No default title"}
          </p>
          <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400 truncate">
            {baseUrl}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Twitter Card: <span className="font-semibold">{g.twitterCard}</span> • Locale:{" "}
            <span className="font-semibold">{g.locale}</span>
          </p>
        </MetricCard>

        <MetricCard
          icon={BotIcon}
          title="Google Crawling & Sitemaps"
          badge={
            <StatusPill
              active={c.enableDynamicSitemap}
              activeLabel="Live XML Sitemap"
              inactiveLabel="Sitemap Off"
            />
          }
        >
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            <StatusPill
              active={isVerified("googleSiteVerification")}
              activeLabel="Google Code Set"
              inactiveLabel={g.googleSiteVerification ? "Google Code Invalid" : "Google Code Unset"}
            />
            <StatusPill
              active={isVerified("bingSiteVerification")}
              activeLabel="Bing Code Set"
              inactiveLabel={g.bingSiteVerification ? "Bing Code Invalid" : "Bing Code Unset"}
            />
          </div>
          <div className="flex items-center gap-2 pt-1.5 flex-wrap">
            <Button
              size="xs"
              variant="outline"
              leftIcon={<ExternalLinkIcon size={11} />}
              onClick={() => window.open(`${baseUrl}/sitemap.xml`, "_blank")}
            >
              sitemap.xml
            </Button>
            <Button
              size="xs"
              variant="outline"
              leftIcon={<ExternalLinkIcon size={11} />}
              onClick={() => window.open(`${baseUrl}/robots.txt`, "_blank")}
            >
              robots.txt
            </Button>
          </div>
        </MetricCard>

        <MetricCard
          icon={ChartColumnIcon}
          title="Analytics & Pixels"
          badge={
            <StatusPill
              active={hasAnalytics}
              activeLabel="Configured"
              inactiveLabel={hasInvalidAnalytics ? "Invalid ID" : "Not Set"}
            />
          }
        >
          <div className="space-y-1 text-[11px]">
            <div>
              GA4:{" "}
              <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                {a.ga4MeasurementId || "—"}
              </span>
            </div>
            <div>
              GTM:{" "}
              <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                {a.gtmId || "—"}
              </span>
            </div>
            <div>
              Meta Pixel / Clarity:{" "}
              <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                {[a.metaPixelId, a.clarityId].filter(Boolean).join(" • ") || "—"}
              </span>
            </div>
          </div>
        </MetricCard>

        <MetricCard
          icon={LinkIcon}
          title="UTM Attribution & Backlinks"
          badge={<StatusPill active={true} activeLabel={`${u.utmCookieDays}d Attribution`} />}
        >
          <p className="text-[11px]">
            Lead UTM capture:{" "}
            <span className="font-bold">Active (Contact + Schemes)</span>
          </p>
          <p className="text-[11px]">
            Share link UTMs:{" "}
            <span className="font-bold">{`Active (${u.defaultShareMedium})`}</span>
          </p>
        </MetricCard>

        <MetricCard
          icon={Building2Icon}
          title="Schema.org JSON-LD"
          badge={<StatusPill active={true} activeLabel={s.businessType || "LocalBusiness"} />}
        >
          <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">
            {co.legalName}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {[co.city, co.state, co.country].filter(Boolean).join(", ")} • {co.openingHours}
          </p>
        </MetricCard>
      </div>
    </div>
  );
}
