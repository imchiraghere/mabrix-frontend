import omit from "lodash/omit";

export const getBlankHeaderPage = () => ({
  id: `page-${Date.now()}`,
  title: "",
  url: "",
  badge: "",
  has_subcategory: false,
  submenu_layout: "mega",
  submenu_footer_text: "",
  submenu_footer_cta_text: "View all services",
  submenu_footer_cta_url: "/products",
  subcategories: [],
});

export const getBlankSubcategory = (group = "") => ({
  id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  group,
  title: "",
  desc: "",
  url: "",
  badge: "",
});

export const LOGO_DISPLAY_MODE_OPTIONS = [
  {
    value: "both",
    label: "Image + Text",
    description: "Display logo image alongside brand title & tagline",
  },
  {
    value: "image",
    label: "Image Only",
    description: "Display only the uploaded logo image (hide title & tagline)",
  },
  {
    value: "text",
    label: "Text Only",
    description: "Display only brand title & tagline (hide logo image)",
  },
];

export const SUBMENU_LAYOUT_OPTIONS = [
  {
    value: "mega",
    label: "Mega Menu (Group-wise)",
    description: "Multi-column grouped panel with bottom summary & View All link",
  },
  {
    value: "list",
    label: "Simple List Dropdown",
    description: "Compact single-column vertical dropdown list",
  },
];

export const MEGA_MENU_SAMPLE_SUBCATEGORIES = [
  { id: "sub-seo", group: "Search & Organic", title: "Search Engine Optimization", desc: "Technical, local & organic growth", url: "/products/seo" },
  { id: "sub-local-seo", group: "Search & Organic", title: "Local SEO", desc: "Maps & regional visibility", url: "/products/local-seo" },
  { id: "sub-tech-seo", group: "Search & Organic", title: "Technical SEO", desc: "Speed, schema & crawlability", url: "/products/technical-seo" },
  { id: "sub-content", group: "Search & Organic", title: "Content Marketing", desc: "Authority & demand generation", url: "/products/content-marketing" },
  { id: "sub-ppc", group: "Paid Acquisition", title: "Google Ads & PPC", desc: "High-intent search campaigns", url: "/products/google-ads-ppc" },
  { id: "sub-meta", group: "Paid Acquisition", title: "Meta Ads", desc: "Facebook & Instagram growth", url: "/products/meta-ads" },
  { id: "sub-web", group: "Web & Commerce", title: "Website Design & Development", desc: "Conversion-focused platforms", url: "/products/website-design-development" },
  { id: "sub-ecom", group: "Web & Commerce", title: "E-commerce Development", desc: "Online stores built to scale", url: "/products/ecommerce-development" },
  { id: "sub-social", group: "Creative & Brand", title: "Social Media Marketing", desc: "Audience & brand engagement", url: "/products/social-media-marketing" },
  { id: "sub-brand", group: "Creative & Brand", title: "Branding & Graphic Design", desc: "Distinctive visual identity", url: "/products/branding-graphic-design" },
  { id: "sub-email", group: "Strategy & Retention", title: "Email Marketing & Lifecycle", desc: "Automated nurture & retention", url: "/products/email-marketing" },
  { id: "sub-cro", group: "Strategy & Retention", title: "Conversion Rate Optimization", desc: "A/B testing & funnel lift", url: "/products/cro" },
  { id: "sub-strategy", group: "Strategy & Retention", title: "Digital Strategy & Consulting", desc: "Full-funnel growth roadmap", url: "/products/digital-strategy" },
];

export const groupSubcategories = (subcategories = []) => {
  const groups = [];
  const map = new Map();
  (Array.isArray(subcategories) ? subcategories : []).forEach((item, idx) => {
    const groupName = String(item?.group || "").trim() || "Services";
    if (!map.has(groupName)) {
      const entry = { name: groupName, items: [] };
      map.set(groupName, entry);
      groups.push(entry);
    }
    map.get(groupName).items.push({ ...item, _index: idx });
  });
  return groups;
};

export const getBlankFooterLink = () => ({
  title: "",
  url: "",
});

export const getBlankFooterAddress = () => ({
  title: "",
  text: "",
  mapUrl: "",
});

export const getBlankFooterSocial = () => ({
  id: `social-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
  name: "",
  icon: "",
  color: "",
  url: "",
  href: "",
});

export const PRESET_SOCIAL_COLORS = [
  { label: "MABRIX Amber", color: "#ffbe18" },
  { label: "Facebook", color: "#1877F2" },
  { label: "Instagram", color: "#E4405F" },
  { label: "LinkedIn", color: "#0A66C2" },
  { label: "YouTube", color: "#FF0000" },
  { label: "WhatsApp", color: "#25D366" },
  { label: "X / Twitter", color: "#000000" },
  { label: "Telegram", color: "#229ED9" },
];

export const INITIAL_SECTION_STATUS = {
  header: true,
  footer: true,
};


export const getInitialHeader = (src) => ({
  is_active: src?.is_active !== false,
  logo_display_mode: src?.logo_display_mode || "both",
  logo_height: Number(src?.logo_height) > 0 ? Number(src.logo_height) : 64,
  logo_title: src?.logo_title || "",
  logo_desc: src?.logo_desc || "",
  loadingText: src?.loadingText || "",
  helplineBadge: src?.helplineBadge || "",
  helplineLabel: src?.helplineLabel || "",
  helplinePhone: src?.helplinePhone || "",
  helplineIcon: src?.helplineIcon || "",
  tollFree: src?.tollFree || "",
  tollFreeLabel: src?.tollFreeLabel || "",
  tollFreeIcon: src?.tollFreeIcon || "",
  emailIcon: src?.emailIcon || "",
  ctaText: src?.ctaText || "",
  ctaLink: src?.ctaLink || "",
  ctaIcon: src?.ctaIcon || "",
  pages: src?.pages ? JSON.parse(JSON.stringify(src.pages)) : [],
});


const buildInitialAddressCards = (address = {}) => {
  if (Array.isArray(address.cards)) {
    return address.cards.map((card) => ({
      title: card?.title || "",
      text: card?.text || "",
      mapUrl: card?.mapUrl || "",
    }));
  }

  const legacy = [];
  if (address.corporate && (address.corporate.title || address.corporate.text || address.corporate.mapUrl)) {
    legacy.push({
      title: address.corporate.title || "",
      text: address.corporate.text || "",
      mapUrl: address.corporate.mapUrl || "",
    });
  }
  if (address.warehouse && (address.warehouse.title || address.warehouse.text || address.warehouse.mapUrl)) {
    legacy.push({
      title: address.warehouse.title || "",
      text: address.warehouse.text || "",
      mapUrl: address.warehouse.mapUrl || "",
    });
  }
  return legacy;
};

export const getInitialFooter = (src) => ({
  is_active: src?.is_active !== false,
  logo_title: src?.about?.title || "",
  aboutBlurb: src?.about?.description || "",
  watermarkText: src?.watermarkText || "",
  copyright: src?.copyright || "",
  quick_links_title: src?.quick_links_title || "",
  contact: {
    title: src?.contact?.title || "",
    phoneTitle: src?.contact?.phoneTitle || "",
    phoneIcon: src?.contact?.phoneIcon || "",
    phones: [...(src?.contact?.phones || [])],
    tollFreeTitle: src?.contact?.tollFreeTitle || "",
    tollFreeIcon: src?.contact?.tollFreeIcon || "",
    tollFree: src?.contact?.tollFree || "",
    emailTitle: src?.contact?.emailTitle || "",
    emailIcon: src?.contact?.emailIcon || "",
    email: src?.contact?.email || "",
  },
  address: {
    title: src?.address?.title || "",
    icon: src?.address?.icon || "",
    cards: buildInitialAddressCards(src?.address),
  },
  quick_links: (src?.quick_links || []).map((link) => ({
    title: link.title || "",
    url: link.url || "",
  })),
  legal_links: (src?.legal_links || []).map((link) => ({
    title: link.title || "",
    url: link.url || "",
  })),
  socials: (src?.socials || []).map((s) => ({
    id: s.id || `social-${Math.random().toString(36).substr(2, 6)}`,
    name: s.name || "",
    icon: s.icon || "",
    color: s.color || "",
    url: s.url || s.href || "",
  })),
});

export const LEGAL_PAGES = {
  "privacy-policy": {
    pageKey: "privacy-policy",
    path: "/privacy-policy",
    label: "Privacy Policy",
    subtitle: "Banner, section heading, ReactQuill document, and SEO synced with pages row privacy-policy.",
  },
  "terms-services": {
    pageKey: "terms-services",
    path: "/terms-of-services",
    label: "Terms of Service",
    subtitle: "Banner, section heading, ReactQuill document, and SEO synced with pages row terms-services.",
  },
};

export const LEGAL_GROUP_FIELDS = {
  banner: ["bg_img", "tag_title", "tag_icon", "title_dark", "title_light", "desc", "breadcrumb_label"],
  data: ["tag_title", "title_dark", "title_light", "desc"],
  seo: ["meta_title", "meta_description", "meta_keywords", "og_image"],
};

const pickFields = (source = {}, fields) =>
  Object.fromEntries(fields.map((field) => [field, source?.[field] ?? ""]));

export const getInitialLegalPage = (src = {}) => ({
  banner: pickFields(src?.banner, LEGAL_GROUP_FIELDS.banner),
  data: pickFields(src?.data, LEGAL_GROUP_FIELDS.data),
  doc: typeof src?.doc === "string" ? src.doc : "",
  seo: pickFields(src?.seo, LEGAL_GROUP_FIELDS.seo),
  sectionStatus: {
    ...(src?.sectionStatus || {}),
    page: src?.sectionStatus?.page !== false,
    banner: src?.sectionStatus?.banner !== false,
    data: src?.sectionStatus?.data !== false,
    doc: src?.sectionStatus?.doc !== false,
    seo: src?.sectionStatus?.seo !== false,
  },
  reusableData: src?.reusableData && typeof src.reusableData === "object" ? src.reusableData : {},
});

export const toLegalPayload = (form) => ({
  banner: form.banner,
  data: form.data,
  doc: form.doc || "",
  seo: form.seo,
  sectionStatus: form.sectionStatus,
  reusableData: form.reusableData || {},
});

export const isLegalFormDirty = (form, initial) =>
  JSON.stringify(toLegalPayload(form)) !== JSON.stringify(toLegalPayload(initial));

// Only technical defaults (the same ones the website applies) are filled in. Content is never invented.
export const getInitialGlobalSeo = (seo = {}, company = {}) => {
  // titleTemplate, crawlDelay, and legacy feature-toggle booleans are stripped so saving cleans them up.
  const g = omit(seo?.global, "titleTemplate");
  const c = omit(seo?.crawling, "crawlDelay");
  const a = omit(seo?.analytics, "enableEventTracking");
  const u = omit(seo?.utm, "enableUtmTracking", "enableShareUtm");
  const s = omit(seo?.schema, "enableSchema");

  // Unknown keys are spread first so that saving this form never deletes them.
  return {
    ...seo,
    global: {
      ...g,
      defaultTitle: g.defaultTitle || "",
      defaultDescription: g.defaultDescription || "",
      defaultKeywords: g.defaultKeywords || "",
      canonicalBase: g.canonicalBase || "",
      siteName: g.siteName || "",
      locale: g.locale || "en_IN",
      ogImage: g.ogImage || "",
      twitterHandle: g.twitterHandle || "",
      twitterCard: g.twitterCard || "summary_large_image",
      googleSiteVerification: g.googleSiteVerification || "",
      bingSiteVerification: g.bingSiteVerification || "",
      robotsDefault:
        g.robotsDefault || "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    crawling: {
      ...c,
      enableDynamicSitemap: c.enableDynamicSitemap !== false,
      robotsDisallowPaths: c.robotsDisallowPaths ?? "/api/",
      excludedSitemapPaths: c.excludedSitemapPaths || "",
    },
    analytics: {
      ...a,
      ga4MeasurementId: a.ga4MeasurementId || "",
      gtmId: a.gtmId || "",
      metaPixelId: a.metaPixelId || "",
      clarityId: a.clarityId || "",
    },
    utm: {
      ...u,
      utmCookieDays: u.utmCookieDays ?? 30,
      defaultShareMedium: u.defaultShareMedium || "social_share",
    },
    schema: {
      ...s,
      businessType: s.businessType || "LocalBusiness",
    },
    company: {
      ...company,
      legalName: company?.legalName || "",
      description: company?.description || "",
      foundingDate: company?.foundingDate || "",
      priceRange: company?.priceRange || "",
      areaServed: company?.areaServed || "",
      streetAddress: company?.streetAddress || "",
      city: company?.city || "",
      state: company?.state || "",
      postalCode: company?.postalCode || "",
      country: company?.country || "",
      geoLat: company?.geoLat || "",
      geoLng: company?.geoLng || "",
      openingHours: company?.openingHours || "",
      googleBusinessUrl: company?.googleBusinessUrl || "",
    },
  };
};

export const toGlobalSeoPayload = (form) => {
  const { company, ...seo } = form || {};
  return {
    seo: {
      ...seo,
      utm: {
        ...(seo.utm || {}),
        utmCookieDays: Math.max(1, Number(seo.utm?.utmCookieDays || 30)),
      },
    },
    company: company || {},
  };
};

// Same rules as the API (services/settings-validator.js). Empty values are allowed.
const SEO_FIELD_RULES = {
  global: {
    canonicalBase: {
      pattern: /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}\/*$/i,
      message: "Use the full https address without a path, e.g. https://www.example.com",
    },
    googleSiteVerification: { pattern: /^[\w=-]{10,}$/, message: "This is not a complete verification code." },
    bingSiteVerification: { pattern: /^[\w=-]{10,}$/, message: "This is not a complete verification code." },
  },
  analytics: {
    ga4MeasurementId: { pattern: /^(G|GT)-[A-Z0-9]{3,}$/i, message: "Format: G- or GT- followed by letters and numbers." },
    gtmId: { pattern: /^(GTM|GT|G)-[A-Z0-9]{3,}$/i, message: "Format: GTM-, G-, or GT- followed by letters and numbers." },
    metaPixelId: { pattern: /^\d{10,20}$/, message: "The Pixel ID is a number of 10 to 20 digits." },
    clarityId: { pattern: /^[a-z0-9]{8,20}$/i, message: "The project ID has 8 to 20 letters and numbers." },
  },
};

/** Accepts the bare verification token or the whole <meta ... content="token" /> tag. */
export const toVerificationCode = (value) => {
  const text = String(value || "");
  return text.match(/content\s*=\s*["']([^"']*)["']/i)?.[1] ?? text;
};

export const isSeoValueValid = (group, field, value) => {
  const text = String(value || "").trim();
  return !text || SEO_FIELD_RULES[group][field].pattern.test(text);
};

/** Returns { "group.field": message } for every invalid value. */
export const validateGlobalSeo = (form) =>
  Object.fromEntries(
    Object.entries(SEO_FIELD_RULES).flatMap(([group, rules]) =>
      Object.entries(rules)
        .filter(([field]) => !isSeoValueValid(group, field, form?.[group]?.[field]))
        .map(([field, rule]) => [`${group}.${field}`, rule.message]),
    ),
  );

export const getInitialWhatsApp = (widget = {}) => ({
  ...widget,
  is_active: widget?.is_active !== false,
  phone_number: widget?.phone_number || "",
  account_name: widget?.account_name || "",
  avatar: widget?.avatar || "",
  status_message: widget?.status_message || "",
  chat_message: widget?.chat_message || "",
  placeholder: widget?.placeholder || "",
  notification: widget?.notification === true,
});

export const validateWhatsApp = (form) => {
  const errors = {};
  const digits = String(form.phone_number || "").replace(/\D/g, "");
  if ((form.is_active || digits) && !/^\d{10,15}$/.test(digits)) {
    errors.phone_number = "Enter the number with country code, 10 to 15 digits.";
  }
  if (form.is_active && !form.account_name.trim()) errors.account_name = "Account name is required.";
  return errors;
};
