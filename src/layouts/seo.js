import React from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { useSettings } from "@/utils/settings-context";
import { resolveFileUrl } from "@/utils/file-url";
import { SEO_DEFAULTS } from "@/utils/const";
import { getSiteUrl, toAbsoluteUrl } from "@/utils/seo";

const Seo = ({
  title,
  description,
  keywords,
  canonical,
  ogTitle,
  ogDescription,
  ogImage,
  ogType = SEO_DEFAULTS.OG_TYPE,
  noindex = false,
  robots,
  articlePublishedTime,
  articleModifiedTime,
  articleAuthor,
  articleSection,
}) => {
  const router = useRouter();
  const { seo, brand_assets: brand } = useSettings();

  const rawPath = (router?.asPath || "/").split("?")[0].split("#")[0] || "/";
  const cleanPath = rawPath === "/" ? "/" : rawPath.replace(/\/+$/, "");
  const global = seo?.global || {};

  const baseUrl = getSiteUrl({ seo });
  const siteName = global.siteName || SEO_DEFAULTS.SITE_NAME;
  const locale = global.locale || SEO_DEFAULTS.LOCALE;
  const twitterCard = global.twitterCard || SEO_DEFAULTS.TWITTER_CARD;
  const twitterHandle = global.twitterHandle || "";

  const finalTitle = title || global.defaultTitle;
  const finalDescription = description || global.defaultDescription;
  const finalKeywords = keywords || global.defaultKeywords;
  const resolvedOg = resolveFileUrl(ogImage || global.ogImage);
  const finalOgImage = toAbsoluteUrl(resolvedOg, baseUrl);
  const pageUrl = `${baseUrl}${cleanPath === "/" ? "" : cleanPath}`;
  const finalCanonical = noindex ? "" : canonical || pageUrl;
  const robotsContent = noindex ? SEO_DEFAULTS.ROBOTS_NOINDEX : robots || global.robotsDefault || SEO_DEFAULTS.ROBOTS_DEFAULT;
  const favicon = resolveFileUrl(brand?.favicon);

  return (
    <Head>
      <meta key="viewport" name="viewport" content="width=device-width, initial-scale=1" />
      <meta key="robots" name="robots" content={robotsContent} />
      {finalTitle && <title key="title">{finalTitle}</title>}
      {finalDescription && (
        <meta key="description" name="description" content={finalDescription} />
      )}
      {finalKeywords && <meta key="keywords" name="keywords" content={finalKeywords} />}
      {finalCanonical && <link key="canonical" rel="canonical" href={finalCanonical} />}

      {/* OpenGraph */}
      <meta key="og:type" property="og:type" content={ogType} />
      <meta key="og:site_name" property="og:site_name" content={siteName} />
      <meta key="og:locale" property="og:locale" content={locale} />
      {finalCanonical && <meta key="og:url" property="og:url" content={finalCanonical} />}
      {finalTitle && <meta key="og:title" property="og:title" content={ogTitle || finalTitle} />}
      {finalDescription && (
        <meta key="og:description" property="og:description" content={ogDescription || finalDescription} />
      )}
      {finalOgImage && <meta key="og:image" property="og:image" content={finalOgImage} />}
      {finalOgImage && finalTitle && (
        <meta key="og:image:alt" property="og:image:alt" content={ogTitle || finalTitle} />
      )}

      {/* Article metadata (for Blog detail pages) */}
      {ogType === "article" && articlePublishedTime && (
        <meta key="article:published_time" property="article:published_time" content={articlePublishedTime} />
      )}
      {ogType === "article" && articleModifiedTime && (
        <meta key="article:modified_time" property="article:modified_time" content={articleModifiedTime} />
      )}
      {ogType === "article" && articleAuthor && (
        <meta key="article:author" property="article:author" content={articleAuthor} />
      )}
      {ogType === "article" && articleSection && (
        <meta key="article:section" property="article:section" content={articleSection} />
      )}

      {/* Twitter Card */}
      <meta key="twitter:card" name="twitter:card" content={twitterCard} />
      {twitterHandle && <meta key="twitter:site" name="twitter:site" content={twitterHandle} />}
      {finalTitle && <meta key="twitter:title" name="twitter:title" content={ogTitle || finalTitle} />}
      {finalDescription && (
        <meta key="twitter:description" name="twitter:description" content={ogDescription || finalDescription} />
      )}
      {finalOgImage && <meta key="twitter:image" name="twitter:image" content={finalOgImage} />}

      {/* Webmaster Verification & Icons */}
      {global.googleSiteVerification && (
        <meta
          key="google-site-verification"
          name="google-site-verification"
          content={global.googleSiteVerification}
        />
      )}
      {global.bingSiteVerification && (
        <meta key="msvalidate.01" name="msvalidate.01" content={global.bingSiteVerification} />
      )}
      {favicon && <link key="icon" rel="icon" href={favicon} />}
    </Head>
  );
};

export default Seo;
