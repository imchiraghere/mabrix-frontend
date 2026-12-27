import { WEBSITE_URL } from "@/utils/const";

export const getSiteUrl = (settings) =>
  String(settings?.seo?.global?.canonicalBase || WEBSITE_URL).replace(/\/+$/, "");

export const toAbsoluteUrl = (value, baseUrl) => {
  if (!value || typeof value !== "string") return "";
  return value.startsWith("/") ? `${baseUrl}${value}` : value;
};

  export const getSeoProps = (source) => {
    const seo = source?.sectionStatus?.seo === false ? {} : source?.seo || {};
    return {
      title: seo.meta_title || seo.title,
      description: seo.meta_description || seo.description,
      keywords: seo.meta_keywords || seo.keywords,
      canonical: seo.canonical_url,
      ogImage: seo.og_image,
    };
  };
