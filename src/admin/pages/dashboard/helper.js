import { getPage, getCustomPages } from "../../api/pages";
import { getProducts } from "../../api/products";
import { getSchemes } from "../../api/schemes";
import { getPortfolios } from "../../api/portfolios";
import { getBlogs } from "../../api/blogs";
import { getTestimonials } from "../../api/testimonials";
import { getMoments } from "../../api/capturing-moments";
import { getSettings } from "../../api/settings";

export const CORE_DASHBOARD_PAGES = [
  { pageKey: "home", title: "Home Page", livePath: "/", adminPath: "/admin/home", type: "core" },
  { pageKey: "about", title: "About Us", livePath: "/about-us", adminPath: "/admin/about-us", type: "core" },
  { pageKey: "contact", title: "Contact Us", livePath: "/contact-us", adminPath: "/admin/contact-us", type: "core" },
  { pageKey: "products", title: "Products & Services", livePath: "/products", adminPath: "/admin/products", type: "core" },
  { pageKey: "schemes", title: "Industries", livePath: "/schemes", adminPath: "/admin/schemes", type: "core" },
  { pageKey: "portfolios", title: "Portfolio / Case Studies", livePath: "/portfolio", adminPath: "/admin/portfolio", type: "core" },
  { pageKey: "capturing_moments", title: "Capturing Moments", livePath: "/capturing-moments", adminPath: "/admin/capturing-moments", type: "core" },
  { pageKey: "testimonials", title: "Customer Reviews", livePath: "/testimonials", adminPath: "/admin/testimonials", type: "core" },
  { pageKey: "blogs", title: "Blogs & Articles", livePath: "/blogs", adminPath: "/admin/blogs", type: "core" },
  { pageKey: "faqs", title: "FAQs", livePath: "/faqs", adminPath: "/admin/faqs", type: "core" },
  { pageKey: "career", title: "Careers", livePath: "/career", adminPath: "/admin/career", type: "core" },
  { pageKey: "privacy-policy", title: "Privacy Policy", livePath: "/privacy-policy", adminPath: "/admin/pages", type: "legal" },
  { pageKey: "terms-services", title: "Terms of Services", livePath: "/terms-of-services", adminPath: "/admin/pages", type: "legal" },
];

export const extractList = (res) => {
  const payload = res?.data;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.rows)) return payload.rows;
  return [];
};

export const formatRelativeDate = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  const diffMs = Date.now() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return "Yesterday";
  if (diffDay < 7) return `${diffDay}d ago`;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

/** Build a real 6-month activity series from item updated_at / created_at dates. */
export const buildMonthlyActivity = (allRecords) => {
  const now = new Date();
  const buckets = [];
  for (let i = 5; i >= 0; i--) {
    const dt = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`;
    buckets.push({
      key,
      month: dt.toLocaleDateString("en-US", { month: "short" }),
      updates: 0,
      pages: 0,
      content: 0,
    });
  }

  const bucketMap = new Map(buckets.map((b) => [b.key, b]));

  allRecords.forEach(({ date, kind }) => {
    if (!date) return;
    const d = new Date(date);
    if (Number.isNaN(d.getTime())) return;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const bucket = bucketMap.get(key);
    if (bucket) {
      bucket.updates += 1;
      if (kind === "page") bucket.pages += 1;
      else bucket.content += 1;
    }
  });

  // Return cumulative total alongside monthly updates so the area curve is informative even for fresh DBs.
  let running = Math.max(0, allRecords.length - buckets.reduce((acc, b) => acc + b.updates, 0));
  return buckets.map((b) => {
    running += b.updates;
    return { ...b, total: running };
  });
};

export async function fetchDashboardData() {
  const [
    customPagesRes,
    productsRes,
    schemesRes,
    portfoliosRes,
    blogsRes,
    testimonialsRes,
    momentsRes,
    settingsRes,
    ...coreResults
  ] = await Promise.allSettled([
    getCustomPages(),
    getProducts(),
    getSchemes(),
    getPortfolios(),
    getBlogs(),
    getTestimonials(),
    getMoments(),
    getSettings(),
    ...CORE_DASHBOARD_PAGES.map((p) => getPage(p.pageKey)),
  ]);

  const customPages = customPagesRes.status === "fulfilled" ? extractList(customPagesRes.value) : [];
  const products = productsRes.status === "fulfilled" ? extractList(productsRes.value) : [];
  const schemes = schemesRes.status === "fulfilled" ? extractList(schemesRes.value) : [];
  const portfolios = portfoliosRes.status === "fulfilled" ? extractList(portfoliosRes.value) : [];
  const blogs = blogsRes.status === "fulfilled" ? extractList(blogsRes.value) : [];
  const testimonials = testimonialsRes.status === "fulfilled" ? extractList(testimonialsRes.value) : [];
  const moments = momentsRes.status === "fulfilled" ? extractList(momentsRes.value) : [];
  const settings = settingsRes.status === "fulfilled" ? settingsRes.value?.data || {} : {};

  const corePages = CORE_DASHBOARD_PAGES.map((p, idx) => {
    const r = coreResults[idx];
    const data = r?.status === "fulfilled" ? r.value?.data || null : null;
    return {
      ...p,
      isVisible: data?.is_visible !== false,
      updatedAt: data?.updated_at || data?.created_at || null,
      hasSeo: Boolean(data?.seo?.metaTitle || data?.seo?.title || data?.seo?.metaDescription || data?.seo?.description),
    };
  });

  const normalizedCustom = customPages.map((cp) => ({
    pageKey: cp.slug,
    title: cp.title || cp.slug,
    livePath: `/${cp.slug}`,
    adminPath: "/admin/pages",
    type: "custom",
    isVisible: cp.is_visible !== false,
    updatedAt: cp.updated_at || cp.created_at || null,
    hasSeo: Boolean(cp.seo?.metaTitle || cp.seo?.metaDescription),
  }));

  const allPages = [...corePages, ...normalizedCustom];
  const publishedPages = allPages.filter((p) => p.isVisible).length;
  const hiddenPages = allPages.length - publishedPages;

  const photos = moments.filter((m) => (m.media_type || m.type || "").toLowerCase() === "photo").length;
  const videos = moments.filter((m) => (m.media_type || m.type || "").toLowerCase() === "video").length;

  // Dynamic CMS & SEO Readiness Score (out of 100%)
  const seoChecks = [
    Boolean(settings?.seo?.global?.defaultTitle || settings?.seo?.global?.siteName),
    Boolean(settings?.seo?.global?.defaultDescription),
    Boolean(settings?.brand_assets?.logo || settings?.brand_assets?.header_logo),
    Boolean(settings?.brand_assets?.favicon),
    publishedPages > 0,
    products.length > 0,
    blogs.length > 0,
    allPages.length > 0 && allPages.filter((p) => p.hasSeo).length / allPages.length >= 0.4,
  ];
  const readinessScore = Math.round((seoChecks.filter(Boolean).length / seoChecks.length) * 100);

  const pagesWithSeo = allPages.filter((p) => p.hasSeo).length;

  // Content Distribution BarChart data (real counts)
  const contentDistribution = [
    { name: "Pages", count: allPages.length, fill: "#3b82f6" },
    { name: "Services", count: products.length, fill: "#f59e0b" },
    { name: "Industries", count: schemes.length, fill: "#06b6d4" },
    { name: "Portfolio", count: portfolios.length, fill: "#8b5cf6" },
    { name: "Blogs", count: blogs.length, fill: "#f97316" },
    { name: "Reviews", count: testimonials.length, fill: "#10b981" },
    { name: "Media", count: moments.length, fill: "#ec4899" },
  ];

  // Collect timestamps for real monthly activity area chart
  const timestampRecords = [
    ...allPages.map((p) => ({ date: p.updatedAt, kind: "page" })),
    ...products.map((i) => ({ date: i.updated_at || i.created_at, kind: "content" })),
    ...schemes.map((i) => ({ date: i.updated_at || i.created_at, kind: "content" })),
    ...portfolios.map((i) => ({ date: i.updated_at || i.created_at, kind: "content" })),
    ...blogs.map((i) => ({ date: i.updated_at || i.created_at, kind: "content" })),
    ...testimonials.map((i) => ({ date: i.updated_at || i.created_at, kind: "content" })),
    ...moments.map((i) => ({ date: i.updated_at || i.created_at, kind: "content" })),
  ];

  const monthlyActivity = buildMonthlyActivity(timestampRecords);

  const totalContentItems =
    allPages.length +
    products.length +
    schemes.length +
    portfolios.length +
    blogs.length +
    testimonials.length +
    moments.length;

  const recentlyUpdatedPages = [...allPages]
    .sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime())
    .slice(0, 6);

  return {
    totalContentItems,
    allPages,
    publishedPages,
    hiddenPages,
    customPagesCount: normalizedCustom.length,
    productsCount: products.length,
    schemesCount: schemes.length,
    portfoliosCount: portfolios.length,
    blogsCount: blogs.length,
    testimonialsCount: testimonials.length,
    momentsCount: moments.length,
    photosCount: photos,
    videosCount: videos,
    readinessScore,
    pagesWithSeo,
    seoChecklist: [
      { label: "Global SEO Title", ok: seoChecks[0] },
      { label: "Global Meta Description", ok: seoChecks[1] },
      { label: "Brand Logo Configured", ok: seoChecks[2] },
      { label: "Favicon Configured", ok: seoChecks[3] },
    ],
    contentDistribution,
    monthlyActivity,
    recentlyUpdatedPages,
    lastSyncedAt: new Date().toISOString(),
  };
}
