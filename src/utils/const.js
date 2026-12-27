// 1. URLs, Endpoints & Hosts
export const WEBSITE_URL = process.env.NEXT_PUBLIC_WEBSITE_URL || "http://localhost:3000";
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5001";
export const API_PREFIX = process.env.NEXT_PUBLIC_API_PREFIX || "/api/v1";
export const API_URL = `${API_BASE_URL}${API_PREFIX}` || "http://localhost:5001/api/v1";
export const S3_BASE_URL = process.env.NEXT_PUBLIC_S3_BASE_URL || "https://12785c208debd817e5ab8766b5b036d5.r2.cloudflarestorage.com/raysteeds-energy";
export const CRM_LEAD_API_URL = process.env.NEXT_PUBLIC_CRM_LEAD_API_URL || "https://crmapi.cosmifycrm.com/api/v1/public/web-forms/bd385ec1bb808a78e0cac11b3774f416a44f3ebc5603ea77";
export const WHATSAPP_HOSTS = ["wa.me", "api.whatsapp.com"];

// 2. Route Slugs & Navigation Labels
export const BREADCRUMB_HOME_LABEL = "Home";
export const SCHEME_INQUIRY_ANCHOR = "#scheme-inquiry";
export const PAGES_SLUG = {
  HOME: "/",
  ABOUT: "/about-us",
  PRODUCTS: "/products",
  SCHEMES: "/schemes",
  PORTFOLIO: "/portfolio",
  TESTIMONIALS: "/testimonials",
  FAQS: "/faqs",
  CAREER: "/career",
  CAPTURING_MOMENTS: "/capturing-moments",
  BLOGS: "/blogs",
  CONTACT: "/contact-us",
  TERMS: "/terms-of-services",
  PRIVACY: "/privacy-policy",
  SITEMAP: "/sitemap",
};

// 3. CSS / UI Class Constants
export const CONTAINER_CLASS = "max-w-[1440px] mx-auto px-4 sm:px-4 lg:px-6";
export const DEFAULT_INPUT_CLASS = "w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 text-xs sm:text-sm font-semibold outline-none transition-all bg-white";
export const DEFAULT_LABEL_CLASS = "block text-xs lg:text-sm font-bold text-slate-700 mb-1.5";
export const FORM_INPUT_ERROR_CLASS = "!border-red-500 focus:!border-red-500 focus:!ring-red-500/15";
export const CONTACT_SELECTOR_TRIGGER_CLASS = "!py-3 !min-h-[46px] !bg-white !border-slate-200 hover:!border-amber-400 !text-slate-800 !font-semibold !text-xs sm:!text-sm";
export const SCHEME_INQUIRY_INPUT_CLASS = "w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-amber-400/70 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15 text-xs sm:text-sm font-semibold text-slate-800 placeholder:text-slate-400 transition-all duration-300 ease-in-out bg-slate-50/50 focus:bg-white";
export const SCHEME_INQUIRY_SELECT_CLASS = "w-full px-4 py-3 rounded-xl border border-slate-200 hover:border-amber-400/70 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50/50 focus:bg-white transition-all duration-300 ease-in-out cursor-pointer disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed";
export const SCHEME_INQUIRY_LABEL_CLASS = "block text-xs font-bold text-[#1b1969] mb-1.5 uppercase tracking-wider";
export const SCHEME_SELECTOR_CLASS = "!py-3 !min-h-[46px] !bg-slate-50/50 hover:!bg-white !border-slate-200 hover:!border-amber-400/70 !text-slate-800 !font-semibold !text-xs sm:!text-sm";

// 4. CRM, Form & Location Constants
export const DEFAULT_COUNTRY = "India";
export const DEFAULT_COUNTRY_CODE = "+91";
export const DEFAULT_PREFERRED_CITY = "Dehradun";

export const DEFAULT_CRM_LEAD_FIELDS = {
  company_id: "",
  lead_source_id: "166",
  lead_rating_id: "168",
  lead_status_id: "147",
  cf_pick_list_141498: "others",
};

export const CONTACT_REQUIRED_FIELDS = {
  first_name: true,
  last_name: false,
  email: true,
  contact_number: true,
  country: true,
  state: true,
  city: true,
  message: true,
};

export const CONTACT_REQUIRED_FIELD_LABELS = [
  ["first_name", "First Name"],
  ["last_name", "Last Name"],
  ["email", "Email"],
  ["contact_number", "Phone Number"],
  ["country", "Country"],
  ["state", "State"],
  ["city", "City"],
  ["message", "Message"],
];

export const CONTACT_EMPTY_FORM = {
  first_name: "",
  last_name: "",
  email: "",
  contact_number: "",
  country: DEFAULT_COUNTRY,
  state: "",
  city: "",
  message: "",
};

export const SCHEME_REQUIRED_FIELDS = {
  first_name: true,
  last_name: false,
  email: true,
  phone: true,
  country: true,
  state: true,
  city: true,
  scheme: true,
  consumer: false,
  message: false,
};

export const SCHEME_REQUIRED_FIELD_LABELS = [
  ["first_name", "First Name"],
  ["last_name", "Last Name"],
  ["email", "Email Address"],
  ["phone", "Phone Number"],
  ["country", "Country"],
  ["state", "State"],
  ["city", "City"],
  ["scheme", "Selected Scheme"],
  ["consumer", "Company / Website URL"],
  ["message", "Message"],
];

export const SCHEME_INQUIRY_EMPTY_FORM = {
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  country: DEFAULT_COUNTRY,
  state: "",
  city: "",
  scheme: "",
  consumerNumber: "",
  message: "",
};

// 5. Timing, Cache & UI Feature Defaults
export const HERO_SLIDE_DURATION_MS = 5000;
export const SCHEME_BENEFITS_SLIDE_MS = 4500;

export const PROGRESSIVE_RENDER_DEFAULTS = {
  TOTAL_COUNT: 0,
  INITIAL_COUNT: 24,
  BATCH_SIZE: 24,
  ROOT_MARGIN_PX: 700,
  CHECK_DELAY_MS: 60,
  ENABLED: true,
};

export const COUNT_UP_DEFAULTS = {
  DURATION: 1600,
  THRESHOLD: 0.25,
};

export const TYPEWRITER_DEFAULTS = {
  SPEED: 40,
  DELAY: 150,
  CURSOR_DELAY: 1500,
};

export const MOMENTS_GRID_DEFAULTS = {
  INITIAL_PHOTOS_COUNT: 24,
  PHOTOS_BATCH_SIZE: 24,
  INITIAL_VIDEOS_COUNT: 12,
  VIDEOS_BATCH_SIZE: 12,
  CARD_ASPECT_RATIOS: [
    { cls: "aspect-[4/5]", ratio: 5 / 4 },
    { cls: "aspect-[16/11]", ratio: 11 / 16 },
    { cls: "aspect-[3/4]", ratio: 4 / 3 },
    { cls: "aspect-square", ratio: 1 },
    { cls: "aspect-[16/10]", ratio: 10 / 16 },
    { cls: "aspect-[4/5]", ratio: 5 / 4 },
    { cls: "aspect-[3/2]", ratio: 2 / 3 },
    { cls: "aspect-[3/4]", ratio: 4 / 3 },
    { cls: "aspect-square", ratio: 1 },
    { cls: "aspect-[16/11]", ratio: 11 / 16 },
    { cls: "aspect-[4/5]", ratio: 5 / 4 },
    { cls: "aspect-[16/10]", ratio: 10 / 16 },
  ],
};

export const IMAGE_PREVIEW_DEFAULTS = {
  VIDEO_EXT_PATTERN: /\.(mp4|webm|ogg|mov)(\?.*)?$/i,
  NEAR_SLIDE_WINDOW: 3,
};

// 6. Analytics, UTM, SEO & Sitemap Constants
export const ANALYTICS_ID_RULES = {
  ga4Id: { pattern: /^(G|GT)-[A-Z0-9]{3,}$/i, normalize: (id) => id.toUpperCase() },
  gtmId: { pattern: /^(GTM|GT|G)-[A-Z0-9]{3,}$/i, normalize: (id) => id.toUpperCase() },
  metaPixelId: { pattern: /^\d{10,20}$/, normalize: (id) => id },
  clarityId: { pattern: /^[a-z0-9]{8,20}$/i, normalize: (id) => id.toLowerCase() },
};

export const UTM_CAMPAIGN_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "gclid",
  "fbclid",
  "msclkid",
];

export const UTM_STORAGE_KEYS = {
  FIRST_TOUCH: "raysteeds_utm_first",
  LAST_TOUCH: "raysteeds_utm_last",
};

export const UTM_DEFAULTS = {
  DAY_IN_MS: 86400 * 1000,
  RETENTION_DAYS: 30,
  SHARE_MEDIUM: "social_share",
};

export const SEO_DEFAULTS = {
  SITE_NAME: "MABRIX Digital Connect",
  LOCALE: "en_US",
  OG_TYPE: "website",
  TWITTER_CARD: "summary_large_image",
  ROBOTS_DEFAULT: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  ROBOTS_NOINDEX: "noindex, nofollow",
};

export const SITEMAP_ALWAYS_ALLOWED_PATTERN = /^\/_next(\/|$)/i;
export const SITEMAP_DEFAULT_DISALLOW = "/api/\n/admin/";

export const SITEMAP_STATIC_PAGES = [
  { key: "home", path: "/", changefreq: "daily", priority: "1.0", label: "Home" },
  { key: "about", path: "/about-us", changefreq: "monthly", priority: "0.8", label: "About Us" },
  { key: "products", path: "/products", changefreq: "weekly", priority: "0.9", label: "Digital Services" },
  { key: "schemes", path: "/schemes", changefreq: "weekly", priority: "0.9", label: "Industries We Serve" },
  { key: "portfolios", path: "/portfolio", changefreq: "weekly", priority: "0.8", label: "Project Portfolio" },
  { key: "testimonials", path: "/testimonials", changefreq: "monthly", priority: "0.7", label: "Client Testimonials" },
  { key: "faqs", path: "/faqs", changefreq: "monthly", priority: "0.8", label: "FAQs" },
  { key: "capturing_moments", path: "/capturing-moments", changefreq: "monthly", priority: "0.7", label: "Agency Culture & Moments" },
  { key: "blogs", path: "/blogs", changefreq: "weekly", priority: "0.8", label: "Marketing Insights & Blogs" },
  { key: "contact", path: "/contact-us", changefreq: "monthly", priority: "0.8", label: "Contact Us" },
  { key: "privacy-policy", path: "/privacy-policy", changefreq: "yearly", priority: "0.5", label: "Privacy Policy" },
  { key: "terms-services", path: "/terms-of-services", changefreq: "yearly", priority: "0.5", label: "Terms of Service" },
  { path: "/sitemap", changefreq: "weekly", priority: "0.6", label: "Sitemap" },
];

export const SITEMAP_COLLECTIONS = [
  { key: "products", changefreq: "monthly", priority: "0.8" },
  { key: "schemes", changefreq: "monthly", priority: "0.8" },
  { key: "blogs", changefreq: "monthly", priority: "0.7" },
];

export const SITEMAP_DATA = {
  seo: {
    title: "Sitemap | Complete Website Directory | MABRIX Digital Connect",
    description: "Explore the complete sitemap directory of MABRIX Digital Connect. Access all digital marketing services, industries, portfolio case studies, insights, and legal policies.",
    keywords: "sitemap, mabrix digital connect sitemap, digital marketing services directory, seo agency sitemap",
  },
  banner: {
    tag_title: "Navigation Directory",
    tag_icon: "LayersIcon",
    title_dark: "Website",
    title_light: "Sitemap",
    desc: "Browse our complete directory of digital marketing services, industries we help grow, portfolio projects, marketing insights, and agency information.",
    bgImage: "/assets/images/mabrix/banner-default.webp",
    breadcrumb: [{ label: "Sitemap" }],
  },
};

// 7. Page Content & Card Constants
export const ABOUT_OVERVIEW_BADGES = [
  {
    textKey: "tag_badge1",
    iconKey: "tag_badge1_icon",
    pillClass: "bg-amber-50 text-amber-900 border-amber-200",
    iconClass: "text-amber-500",
  },
  {
    textKey: "tag_badge2",
    iconKey: "tag_badge2_icon",
    pillClass: "bg-emerald-50 text-emerald-900 border-emerald-200",
    iconClass: "text-emerald-500",
  },
  {
    textKey: "tag_badge3",
    iconKey: "tag_badge3_icon",
    pillClass: "bg-blue-50 text-blue-900 border-blue-200",
    iconClass: "text-blue-500",
  },
];

export const ABOUT_SHOWCASE_IMAGES = [
  { imageKey: "main", labelKey: "main_label" },
  { imageKey: "secondary", labelKey: "secondary_label" },
];

export const ABOUT_ANATOMY_CARDS = [
  {
    key: "ray",
    iconKey: "anatomy_ray_icon",
    titleKey: "anatomy_ray_title",
    descKey: "anatomy_ray_desc",
  },
  {
    key: "steeds",
    iconKey: "anatomy_steeds_icon",
    titleKey: "anatomy_steeds_title",
    descKey: "anatomy_steeds_desc",
  },
];

export const ABOUT_HIGHLIGHT_CARDS = [
  {
    key: "vision",
    cardClass: "from-amber-500/10 via-amber-400/5 border-amber-300",
    glowClass: "bg-amber-400/15",
    badgeClass: "bg-amber-400 text-slate-950",
    footerClass: "border-amber-200/80 text-amber-900",
  },
  {
    key: "commitment",
    cardClass: "from-blue-600/10 via-blue-500/5 border-blue-200",
    glowClass: "bg-blue-500/15",
    badgeClass: "bg-[#1b1969] text-white",
    footerClass: "border-blue-200/80 text-blue-900",
  },
];

export const SHARE_NETWORKS = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    getHref: (title, url) =>
      `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    getHref: (_title, url) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
  {
    key: "x",
    label: "X",
    getHref: (title, url) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
  },
];

export const POPULAR_DESTINATIONS = [
  {
    title: "Digital Marketing Services",
    href: PAGES_SLUG.PRODUCTS,
    desc: "SEO, Google & Meta Ads, content marketing, web development, and branding.",
    icon: "ZapIcon",
    badge: "12 Services",
  },
  {
    title: "Industries We Help Grow",
    href: PAGES_SLUG.SCHEMES,
    desc: "Tailored growth frameworks for Healthcare, E-Commerce, SaaS, Real Estate & more.",
    icon: "LandmarkIcon",
    badge: "8 Industries",
  },
  {
    title: "Project Portfolio",
    href: PAGES_SLUG.PORTFOLIO,
    desc: "Explore digital growth campaigns, web platforms, and brand transformations.",
    icon: "SparklesIcon",
    badge: "Case Studies",
  },
  {
    title: "Marketing Insights & Blogs",
    href: PAGES_SLUG.BLOGS,
    desc: "Practical guides on SEO, paid media, conversion optimization, and growth.",
    icon: "FileTextIcon",
    badge: "Insights",
  },
];
