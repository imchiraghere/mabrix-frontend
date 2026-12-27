import { resolveFileUrl } from "@/utils/file-url";
import { getSiteUrl, toAbsoluteUrl as toAbs } from "@/utils/seo";

// The article date typed in admin (for example "July 10, 2025") as YYYY-MM-DD.
export const toIsoDay = (value) => {
  const date = new Date(value || "");
  if (Number.isNaN(date.getTime())) return undefined;
  const pad = (part) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

/** Builds global Organization + LocalBusiness + WebSite JSON-LD schemas from DB settings. */
export const buildGlobalSchemas = (settings = {}) => {
  const baseUrl = getSiteUrl(settings);
  const co = settings?.company || {};
  const footer = settings?.footer || {};
  const header = settings?.header || {};
  const brand = settings?.brand_assets || {};

  const legalName = co.legalName || footer?.about?.title || "MABRIX Digital Connect";
  const logoUrl = toAbs(resolveFileUrl(brand?.headerLogo || "/assets/images/mabrix/mabrix-logo.png"), baseUrl);
  const socials = Array.isArray(footer?.socials)
    ? footer.socials.map((s) => s?.href || s?.url).filter((u) => /^https?:\/\//i.test(String(u || "")))
    : [];
  if (co.googleBusinessUrl && /^https?:\/\//i.test(co.googleBusinessUrl)) {
    socials.push(co.googleBusinessUrl);
  }

  const phones = [
    ...(Array.isArray(footer?.contact?.phones) ? footer.contact.phones : []),
    footer?.contact?.tollFree,
    header?.helplinePhone,
  ].filter(Boolean);

  const address =
    co.streetAddress || co.city || co.state
      ? {
        "@type": "PostalAddress",
        streetAddress: co.streetAddress || undefined,
        addressLocality: co.city || "Dehradun",
        addressRegion: co.state || "Uttarakhand",
        postalCode: co.postalCode || undefined,
        addressCountry: co.country || "IN",
      }
      : undefined;

  const geo =
    co.geoLat && co.geoLng
      ? {
        "@type": "GeoCoordinates",
        latitude: Number(co.geoLat),
        longitude: Number(co.geoLng),
      }
      : undefined;

  const businessType = settings?.seo?.schema?.businessType || "LocalBusiness";

  return [
    {
      "@context": "https://schema.org",
      "@type": [businessType, "Organization"],
      "@id": `${baseUrl}/#organization`,
      name: legalName,
      url: baseUrl,
      logo: logoUrl || undefined,
      image: logoUrl || undefined,
      description:
        co.description ||
        settings?.seo?.global?.defaultDescription ||
        "Turnkey residential, commercial, and industrial solar EPC company.",
      email: footer?.contact?.email || undefined,
      telephone: phones[0] || undefined,
      foundingDate: co.foundingDate || undefined,
      priceRange: co.priceRange || undefined,
      areaServed: co.areaServed || undefined,
      openingHours: co.openingHours || undefined,
      address,
      geo,
      sameAs: socials.length > 0 ? Array.from(new Set(socials)) : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: settings?.seo?.global?.siteName || legalName,
      publisher: { "@id": `${baseUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ];
};

export const buildBreadcrumbSchema = ({ items = [], homeLabel = "Home", baseUrl }) => {
  if (!Array.isArray(items) || items.length === 0) return null;

  const list = [
    { "@type": "ListItem", position: 1, name: homeLabel, item: `${baseUrl}/` },
    ...items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 2,
      name: item.label,
      ...(item.link ? { item: toAbs(item.link, baseUrl) } : {}),
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list,
  };
};

export const buildFaqSchema = (items = []) => {
  const valid = (Array.isArray(items) ? items : []).filter(
      (item) => (item?.question || item?.ques || item?.q) && (item?.answer || item?.ans || item?.a)
  );
if (valid.length === 0) return null;

return {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: valid.map((item) => ({
    "@type": "Question",
    name: item.question || item.ques || item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: String(item.answer || item.ans || item.a).replace(/<[^>]*>/g, " ").trim(),
    },
  })),
};
};

export const buildProductSchema = ({ product, pagePath, settings = {} }) => {
  if (!product) return null;
  const baseUrl = getSiteUrl(settings);
  const image = toAbs(resolveFileUrl(product.seo?.og_image || product.bg_img || product.bannerImage), baseUrl);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title || product.name,
    description: product.seo?.meta_description || product.desc || product.short_desc || "",
    image: image || undefined,
    url: `${baseUrl}${pagePath}`,
    brand: {
      "@type": "Brand",
      name: settings?.company?.legalName || "MABRIX Digital Connect",
    },
    category: "Digital Marketing & Growth Services",
  };
};

export const buildSchemeSchema = ({ scheme, pagePath, settings = {} }) => {
  if (!scheme) return null;
  const baseUrl = getSiteUrl(settings);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: scheme.title,
    description: scheme.seo?.meta_description || scheme.desc || scheme.short_desc || "",
    serviceType: "Industry Digital Growth Program",
    url: `${baseUrl}${pagePath}`,
    provider: {
      "@type": "Organization",
      name: settings?.company?.legalName || "MABRIX Digital Connect",
    },
    areaServed: settings?.company?.areaServed || "International",
  };
};

export const buildBlogSchema = ({ blog, fullTitle, pagePath, settings = {} }) => {
  if (!blog) return null;
  const baseUrl = getSiteUrl(settings);
  const image = toAbs(resolveFileUrl(blog.seo?.og_image || blog.bg_img || blog.banner_image), baseUrl);
  const logo = toAbs(resolveFileUrl(settings?.brand_assets?.headerLogo || "/assets/images/mabrix/mabrix-logo.png"), baseUrl);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.seo?.meta_title || fullTitle,
    description: blog.seo?.meta_description || blog.desc || "",
    image: image || undefined,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}${pagePath}`,
    },
    author: {
      "@type": "Person",
      name: blog.author || "MABRIX Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: settings?.company?.legalName || "MABRIX Digital Connect",
      logo: logo ? { "@type": "ImageObject", url: logo } : undefined,
    },
    datePublished: toIsoDay(blog.date) || blog.created_at || undefined,
    dateModified: blog.updated_at || toIsoDay(blog.date) || undefined,
  };
};
