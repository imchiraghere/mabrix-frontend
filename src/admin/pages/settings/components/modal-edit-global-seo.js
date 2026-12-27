import { useState, useEffect, useRef } from "react";
import Modal from "../../../components/modal";
import Button from "../../../components/button";
import Input from "../../../components/input";
import ToggleSwitch from "../../../components/toggle";
import MediaCardUploader from "../../../components/media-card-uploader";
import { useConfirmModal } from "../../../components/confirm-modal";
import {
  getInitialGlobalSeo,
  toGlobalSeoPayload,
  toVerificationCode,
  validateGlobalSeo,
} from "../helper";
import { showToast } from "../../../utils/toast";
import { TOAST_TYPE, WEBSITE_URL } from "../../../utils/constant";
import {
  SaveIcon,
  GlobeIcon,
  BotIcon,
  ChartColumnIcon,
  LinkIcon,
  Building2Icon,
  CopyIcon,
  CheckIcon,
} from "@animateicons/react/lucide";

const TABS = [
  { key: "meta", label: "Meta & Social", icon: GlobeIcon },
  { key: "crawling", label: "Crawling & Sitemap", icon: BotIcon },
  { key: "analytics", label: "Analytics & Pixels", icon: ChartColumnIcon },
  { key: "utm", label: "UTMs & Backlinks", icon: LinkIcon },
  { key: "schema", label: "Business Schema", icon: Building2Icon },
];

// Tab that holds each validated field.
const FIELD_TABS = {
  "global.canonicalBase": "meta",
  "global.googleSiteVerification": "crawling",
  "global.bingSiteVerification": "crawling",
  "analytics.ga4MeasurementId": "analytics",
  "analytics.gtmId": "analytics",
  "analytics.metaPixelId": "analytics",
  "analytics.clarityId": "analytics",
};

const UTM_PRESETS = [
  { label: "Google Business Profile", source: "google", medium: "gbp", campaign: "local_profile" },
  { label: "Justdial Directory", source: "justdial", medium: "referral", campaign: "directory_listing" },
  { label: "IndiaMART Listing", source: "indiamart", medium: "referral", campaign: "b2b_backlink" },
  { label: "Facebook / Instagram Bio", source: "instagram", medium: "social", campaign: "bio_link" },
  { label: "WhatsApp Broadcast", source: "whatsapp", medium: "messaging", campaign: "solar_subsidy" },
  { label: "Google Ads Search", source: "google", medium: "cpc", campaign: "pm_surya_ghar" },
];

export default function ModalEditGlobalSeo({
  isOpen,
  seoData,
  companyData,
  isSaving,
  onSave,
  onClose,
}) {
  const { confirm } = useConfirmModal();
  const [form, setForm] = useState(() => getInitialGlobalSeo(seoData, companyData));
  const [activeTab, setActiveTab] = useState("meta");
  const [errors, setErrors] = useState({});
  const lastSigRef = useRef(JSON.stringify({ seoData, companyData }));

  useEffect(() => {
    const sig = JSON.stringify({ seoData, companyData });
    if (isOpen && sig !== lastSigRef.current) {
      lastSigRef.current = sig;
      setForm(getInitialGlobalSeo(seoData, companyData));
    }
  }, [isOpen, seoData, companyData]);

  const initialPayload = toGlobalSeoPayload(getInitialGlobalSeo(seoData, companyData));
  const currentPayload = toGlobalSeoPayload(form);
  const isDirty = JSON.stringify(currentPayload) !== JSON.stringify(initialPayload);

  const setGroup = (group) => (field, value) => {
    setErrors((prev) => ({ ...prev, [`${group}.${field}`]: undefined }));
    setForm((prev) => ({
      ...prev,
      [group]: { ...(prev[group] || {}), [field]: value },
    }));
  };

  const handleSave = () => {
    const found = validateGlobalSeo(form);
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      setActiveTab(FIELD_TABS[firstInvalid] || "meta");
      showToast({
        title: "Check Highlighted Fields",
        message: "Correct or clear the highlighted values, then save again.",
        type: TOAST_TYPE.ERROR,
      });
      return;
    }
    onSave(toGlobalSeoPayload(form));
  };

  const requestClose = async () => {
    if (isSaving) return;
    if (isDirty) {
      const discard = await confirm({
        title: "Discard Unsaved SEO Changes?",
        message: "You have unsaved SEO configuration changes. Discard them and close?",
        confirmText: "Discard Changes",
        confirmVariant: "delete",
      });
      if (!discard) return;
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={requestClose}
      title="Global SEO, Crawling, Analytics, UTMs & Schema"
      subtitle="Manage site-wide Google Search optimization, analytics tags, UTM tracking, and LocalBusiness rich results."
      icon={GlobeIcon}
      maxWidth="max-w-4xl"
      footer={
        <>
          <Button variant="outline" size="md" onClick={requestClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<SaveIcon size={16} />}
            loading={isSaving}
            disabled={isSaving}
            onClick={handleSave}
          >
            Save SEO Settings
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto no-scrollbar">
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <Button
                key={tab.key}
                type="button"
                size="xs"
                variant={active ? "primary" : "ghost"}
                leftIcon={<tab.icon size={12} />}
                className="whitespace-nowrap"
                aria-pressed={active}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </Button>
            );
          })}
        </div>

        {activeTab === "meta" && (
          <MetaSocialTab global={form.global} errors={errors} onChange={setGroup("global")} />
        )}

        {activeTab === "crawling" && (
          <CrawlingTab
            global={form.global}
            crawling={form.crawling}
            errors={errors}
            onGlobalChange={setGroup("global")}
            onCrawlChange={setGroup("crawling")}
          />
        )}

        {activeTab === "analytics" && (
          <AnalyticsTab analytics={form.analytics} errors={errors} onChange={setGroup("analytics")} />
        )}

        {activeTab === "utm" && (
          <UtmBacklinksTab
            utm={form.utm}
            canonicalBase={form.global?.canonicalBase}
            onChange={setGroup("utm")}
          />
        )}

        {activeTab === "schema" && (
          <SchemaTab
            schema={form.schema}
            company={form.company}
            onSchemaChange={setGroup("schema")}
            onCompanyChange={setGroup("company")}
          />
        )}
      </div>
    </Modal>
  );
}

function MetaSocialTab({ global: g, errors, onChange }) {
  const titleLen = (g.defaultTitle || "").length;
  const descLen = (g.defaultDescription || "").length;

  return (
    <div className="space-y-4">
      <Modal.Section
        title="Default Search Meta Tags"
        description="Used only when a page, product, scheme or blog has no SEO values of its own. Edit those on their own screens."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Default Title
              </span>
              <span className="text-[10px] font-bold text-slate-400">{titleLen}/60 chars</span>
            </div>
            <Input
              placeholder="Raysteeds Energy Private Limited | Solar Power Solutions"
              value={g.defaultTitle || ""}
              onChange={(e) => onChange("defaultTitle", e.target.value)}
            />
          </div>
          <Input
            label="Site Name (og:site_name)"
            placeholder="Raysteeds Energy Private Limited"
            value={g.siteName || ""}
            onChange={(e) => onChange("siteName", e.target.value)}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
              Default Meta Description
            </span>
            <span className="text-[10px] font-bold text-slate-400">{descLen}/160 chars</span>
          </div>
          <Input
            as="textarea"
            rows={3}
            placeholder="Describe your company in 140-160 characters for Google Search results."
            value={g.defaultDescription || ""}
            onChange={(e) => onChange("defaultDescription", e.target.value)}
          />
        </div>

        <Input
          label="Default Target Keywords"
          placeholder="solar panels dehradun, rooftop solar uttarakhand, pm surya ghar"
          hint="Comma-separated primary keywords."
          value={g.defaultKeywords || ""}
          onChange={(e) => onChange("defaultKeywords", e.target.value)}
        />
      </Modal.Section>

      <Modal.Section
        title="Canonical Domain & Social Cards (OpenGraph / Twitter)"
        description="Prevents duplicate URL indexing across www / query links and styles social previews."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Input
            label="Canonical Base URL"
            placeholder="https://www.raysteedsenergy.com"
            hint="The address visitors end up on (with www if your site redirects to it)."
            error={errors["global.canonicalBase"]}
            value={g.canonicalBase || ""}
            onChange={(e) => onChange("canonicalBase", e.target.value)}
          />
          <Input
            label="Twitter / X Handle"
            placeholder="@raysteedsenergy"
            value={g.twitterHandle || ""}
            onChange={(e) => onChange("twitterHandle", e.target.value)}
          />
          <Input
            label="Locale (og:locale)"
            placeholder="en_IN"
            value={g.locale || ""}
            onChange={(e) => onChange("locale", e.target.value)}
          />
        </div>

        <div className="max-w-[260px]">
          <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
            Default Social Share Image (1200x630)
          </p>
          <MediaCardUploader
            type="image"
            value={g.ogImage || ""}
            label="Default OG / Twitter Image"
            sublabel="1200x630 PNG or JPG"
            aspectRatio="aspect-[1200/630]"
            onUpload={(url) => onChange("ogImage", url)}
            onRemove={() => onChange("ogImage", "")}
          />
        </div>
      </Modal.Section>
    </div>
  );
}

function CrawlingTab({ global: g, crawling: c, errors, onGlobalChange, onCrawlChange }) {
  return (
    <div className="space-y-4">
      <Modal.Section
        title="Search Engine Verification"
        description="Paste the verification token from Google Search Console (HTML tag method) and Bing Webmaster Tools."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input
            label="Google Site Verification Code"
            placeholder="e.g. abc123XYZ_google_verification_token"
            hint="Outputs <meta name='google-site-verification' /> on every page."
            value={g.googleSiteVerification || ""}
            error={errors["global.googleSiteVerification"]}
            onChange={(e) => onGlobalChange("googleSiteVerification", toVerificationCode(e.target.value))}
          />
          <Input
            label="Bing Webmaster Verification Code"
            placeholder="e.g. F4A9C123... (optional)"
            hint="Outputs <meta name='msvalidate.01' />."
            value={g.bingSiteVerification || ""}
            error={errors["global.bingSiteVerification"]}
            onChange={(e) => onGlobalChange("bingSiteVerification", toVerificationCode(e.target.value))}
          />
        </div>
      </Modal.Section>

      <Modal.Section
        title="Googlebot Crawling, Robots & Dynamic XML Sitemap"
        description="Controls /robots.txt directives, meta robots defaults, and automatic /sitemap.xml generation from live DB pages, products, schemes, and blogs."
      >
        <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white dark:bg-[#0c102c] border border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              Enable Live Dynamic XML Sitemap (/sitemap.xml)
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Automatically includes active Pages, Products, Govt Schemes, and Published Blogs.
            </p>
          </div>
          <ToggleSwitch
            enabled={c.enableDynamicSitemap !== false}
            onChange={(val) => onCrawlChange("enableDynamicSitemap", val)}
          />
        </div>

        <Input
          label="Default Robots Meta Directive"
          placeholder="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
          hint="404 and inactive pages automatically emit noindex, nofollow."
          value={g.robotsDefault || ""}
          onChange={(e) => onGlobalChange("robotsDefault", e.target.value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input
            as="textarea"
            rows={4}
            label="Robots.txt Disallow Paths (one per line)"
            placeholder="/api/"
            hint="Paths crawlers should skip. /_next/ is always allowed because Google needs it to render pages."
            value={c.robotsDisallowPaths || ""}
            onChange={(e) => onCrawlChange("robotsDisallowPaths", e.target.value)}
          />
          <Input
            as="textarea"
            rows={4}
            label="Exclude Paths from Sitemap (one per line)"
            placeholder={"/404\n/thank-you"}
            hint="Paths hidden from /sitemap.xml."
            value={c.excludedSitemapPaths || ""}
            onChange={(e) => onCrawlChange("excludedSitemapPaths", e.target.value)}
          />
        </div>
      </Modal.Section>
    </div>
  );
}

function AnalyticsTab({ analytics: a, errors, onChange }) {
  return (
    <div className="space-y-4">
      <Modal.Section
        title="Tracking IDs (GA4, Tag Manager, Meta Pixel & Clarity)"
        description="Leave any ID blank if not in use. Active IDs are rendered in the page head across the website."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input
            label="Google Analytics 4 (GA4) Measurement ID"
            placeholder="G-XXXXXXXXXX"
            hint="Tracks page views and conversions via gtag.js (supports G- or GT- IDs)."
            value={a.ga4MeasurementId || ""}
            error={errors["analytics.ga4MeasurementId"]}
            onChange={(e) => onChange("ga4MeasurementId", e.target.value.trim())}
          />
          <Input
            label="Google Tag Manager (GTM) / Google Tag ID"
            placeholder="G-XXXXXXXXXX"
            hint="Supports GTM-XXXXXXX containers and G-/GT- Google Tags. If a GTM container already sends data to GA4, leave GA4 empty to avoid double counting."
            value={a.gtmId || ""}
            error={errors["analytics.gtmId"]}
            onChange={(e) => onChange("gtmId", e.target.value.trim())}
          />
          <Input
            label="Meta / Facebook Pixel ID"
            placeholder="123456789012345"
            hint="Tracks PageView & Lead events for Meta Ads."
            value={a.metaPixelId || ""}
            error={errors["analytics.metaPixelId"]}
            onChange={(e) => onChange("metaPixelId", e.target.value.trim())}
          />
          <Input
            label="Microsoft Clarity Project ID"
            placeholder="abcd1234ef"
            hint="Heatmaps & session recordings."
            value={a.clarityId || ""}
            error={errors["analytics.clarityId"]}
            onChange={(e) => onChange("clarityId", e.target.value.trim())}
          />
        </div>
      </Modal.Section>
    </div>
  );
}

function UtmBacklinksTab({ utm: u, canonicalBase, onChange }) {
  const [builderPath, setBuilderPath] = useState("/contact-us");
  const [source, setSource] = useState("google");
  const [medium, setMedium] = useState("gbp");
  const [campaign, setCampaign] = useState("local_profile");
  const [copied, setCopied] = useState(false);

  const cleanBase = (canonicalBase || WEBSITE_URL || "").replace(/\/+$/, "");
  const cleanPath = builderPath.startsWith("/") ? builderPath : `/${builderPath}`;
  const query = new URLSearchParams();
  if (source.trim()) query.set("utm_source", source.trim());
  if (medium.trim()) query.set("utm_medium", medium.trim());
  if (campaign.trim()) query.set("utm_campaign", campaign.trim());
  const builtUrl = `${cleanBase}${cleanPath}${query.toString() ? `?${query.toString()}` : ""}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(builtUrl);
      setCopied(true);
      showToast({
        title: "Campaign Link Copied",
        message: "Ready to paste in your backlink directory, ad, or social bio.",
        type: TOAST_TYPE.SUCCESS,
      });
    } catch {
      // ignore clipboard denial
    }
  };

  return (
    <div className="space-y-4">
      <Modal.Section
        title="UTM Capture & Lead Attribution"
        description="Captures utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, fbclid, referrer, and landing page across navigation and attaches them to lead forms."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input
            type="number"
            min={1}
            max={365}
            label="Attribution Retention (Days)"
            value={u.utmCookieDays ?? 30}
            onChange={(e) => onChange("utmCookieDays", e.target.value)}
          />

          <Input
            label="Default Share utm_medium"
            placeholder="social_share"
            value={u.defaultShareMedium || ""}
            onChange={(e) => onChange("defaultShareMedium", e.target.value)}
          />
        </div>
      </Modal.Section>

      <Modal.Section
        title="Backlink & Campaign UTM Link Builder"
        description="Generate tracked backlink URLs for Google Business Profile, Justdial, IndiaMART, Meta Ads, WhatsApp, and social bios."
      >
        <div className="flex flex-wrap gap-1.5">
          {UTM_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setSource(preset.source);
                setMedium(preset.medium);
                setCampaign(preset.campaign);
              }}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/25 transition cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Input
            label="Page Path"
            placeholder="/contact-us"
            value={builderPath}
            onChange={(e) => setBuilderPath(e.target.value)}
          />
          <Input
            label="utm_source"
            placeholder="google"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
          <Input
            label="utm_medium"
            placeholder="gbp"
            value={medium}
            onChange={(e) => setMedium(e.target.value)}
          />
          <Input
            label="utm_campaign"
            placeholder="local_profile"
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <code className="text-[11px] font-mono text-slate-800 dark:text-slate-200 break-all flex-1">
            {builtUrl}
          </code>
          <Button
            type="button"
            size="xs"
            variant="primary"
            leftIcon={copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
            onClick={handleCopy}
            onMouseLeave={() => setCopied(false)}
            onBlur={() => setCopied(false)}
          >
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </Modal.Section>
    </div>
  );
}

function SchemaTab({ schema: s, company: co, onSchemaChange, onCompanyChange }) {
  return (
    <div className="space-y-4">
      <Modal.Section
        title="JSON-LD Structured Data Engine"
        description="Automatically generates Organization, LocalBusiness, WebSite, Product, GovernmentService, BlogPosting, BreadcrumbList, and FAQPage schemas."
      >
        <div className="max-w-md">
          <Input
            label="Schema Business @type"
            placeholder="LocalBusiness"
            hint="e.g. LocalBusiness or HomeAndConstructionBusiness"
            value={s.businessType || ""}
            onChange={(e) => onSchemaChange("businessType", e.target.value)}
          />
        </div>
      </Modal.Section>

      <Modal.Section
        title="LocalBusiness NAP (Name, Address, Phone & Geo)"
        description="Keep consistent with your Google Business Profile and backlink citations for local solar SEO."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input
            label="Legal Business Name"
            value={co.legalName || ""}
            onChange={(e) => onCompanyChange("legalName", e.target.value)}
          />
          <Input
            label="Area Served"
            placeholder="Dehradun, Uttarakhand, North India"
            value={co.areaServed || ""}
            onChange={(e) => onCompanyChange("areaServed", e.target.value)}
          />
        </div>

        <Input
          as="textarea"
          rows={2}
          label="Schema Business Description"
          value={co.description || ""}
          onChange={(e) => onCompanyChange("description", e.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <Input
            label="Street Address"
            value={co.streetAddress || ""}
            onChange={(e) => onCompanyChange("streetAddress", e.target.value)}
          />
          <Input
            label="City"
            value={co.city || ""}
            onChange={(e) => onCompanyChange("city", e.target.value)}
          />
          <Input
            label="State"
            value={co.state || ""}
            onChange={(e) => onCompanyChange("state", e.target.value)}
          />
          <Input
            label="Postal Code"
            value={co.postalCode || ""}
            onChange={(e) => onCompanyChange("postalCode", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <Input
            label="Country Code"
            placeholder="IN"
            value={co.country || ""}
            onChange={(e) => onCompanyChange("country", e.target.value)}
          />
          <Input
            label="Opening Hours"
            placeholder="Mo-Sa 09:30-18:30"
            value={co.openingHours || ""}
            onChange={(e) => onCompanyChange("openingHours", e.target.value)}
          />
          <Input
            label="Latitude (Optional)"
            placeholder="30.3165"
            value={co.geoLat || ""}
            onChange={(e) => onCompanyChange("geoLat", e.target.value)}
          />
          <Input
            label="Longitude (Optional)"
            placeholder="78.0322"
            value={co.geoLng || ""}
            onChange={(e) => onCompanyChange("geoLng", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Input
            label="Founding Year"
            placeholder="2020"
            value={co.foundingDate || ""}
            onChange={(e) => onCompanyChange("foundingDate", e.target.value)}
          />
          <Input
            label="Price Range"
            placeholder="₹₹"
            value={co.priceRange || ""}
            onChange={(e) => onCompanyChange("priceRange", e.target.value)}
          />
          <Input
            label="Google Business Profile URL (sameAs)"
            placeholder="https://g.page/r/..."
            value={co.googleBusinessUrl || ""}
            onChange={(e) => onCompanyChange("googleBusinessUrl", e.target.value)}
          />
        </div>
      </Modal.Section>
    </div>
  );
}
