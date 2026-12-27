import { getSitemap } from "@/api/sitemap";
import { getSettings } from "@/api/settings";
import { getSiteUrl } from "@/utils/seo";
import { SITEMAP_STATIC_PAGES, SITEMAP_COLLECTIONS, SITEMAP_ALWAYS_ALLOWED_PATTERN, SITEMAP_DEFAULT_DISALLOW } from "@/utils/const";

const toPaths = (raw) =>
  String(raw ?? "")
    .split(/\r?\n|,/)
    .reduce((acc, line) => {
      const clean = line.trim();
      if (clean) acc.push(clean.startsWith("/") ? clean : `/${clean}`);
      return acc;
    }, []);

const toIsoDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
};

const toRecordPath = (slug, prefix) => {
  const clean = String(slug || "").trim().replace(/^\/+/, "");
  if (!clean) return "";
  return clean.startsWith(`${prefix}/`) ? `/${clean}` : `/${prefix}/${clean}`;
};

const buildSitemapEntry = ({ path, title, desc = "", updatedAt, changefreq, priority }) => {
  const lastmod = toIsoDate(updatedAt);
  return {
    path,
    title,
    desc,
    ...(lastmod ? { lastmod } : {}),
    changefreq,
    priority,
  };
};

export const getCrawlSettings = (settings) => {
  const crawling = settings?.seo?.crawling || {};
  return {
    baseUrl: getSiteUrl(settings),
    enableDynamicSitemap: crawling.enableDynamicSitemap !== false,
    disallowPaths: toPaths(crawling.robotsDisallowPaths ?? SITEMAP_DEFAULT_DISALLOW).filter(
      (path) => !SITEMAP_ALWAYS_ALLOWED_PATTERN.test(path)
    ),
    excludedPaths: new Set(toPaths(crawling.excludedSitemapPaths)),
  };
};

export async function fetchLiveSiteInventory() {
  const [settingsRes, sitemapRes] = await Promise.all([getSettings(), getSitemap()]);
  const settings = settingsRes?.data || null;
  const crawl = getCrawlSettings(settings);
  const data = sitemapRes?.data || {};
  const pages = new Map((data.pages || []).map((page) => [page.page_key, page]));

  const corePages = SITEMAP_STATIC_PAGES.reduce((acc, def) => {
    const page = pages.get(def.key);
    if (page?.is_visible !== false && !crawl.excludedPaths.has(def.path)) {
      acc.push(
        buildSitemapEntry({
          path: def.path,
          title: page?.title || def.label,
          desc: page?.desc,
          updatedAt: page?.updated_at,
          changefreq: def.changefreq,
          priority: def.priority,
        })
      );
    }
    return acc;
  }, []);

  const collections = Object.fromEntries(
    SITEMAP_COLLECTIONS.map(({ key, changefreq, priority }) => [
      key,
      (data[key] || []).reduce((acc, item) => {
        const path = toRecordPath(item.slug_url, key);
        if (path && !crawl.excludedPaths.has(path)) {
          acc.push(
            buildSitemapEntry({
              path,
              title: item.title || item.slug_url,
              desc: item.desc,
              updatedAt: item.updated_at,
              changefreq,
              priority,
            })
          );
        }
        return acc;
      }, []),
    ])
  );

  return { ...crawl, corePages, ...collections };
}
