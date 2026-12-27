import { fetchLiveSiteInventory } from "@/utils/seo-sitemap";

const escapeXml = (str) =>
  String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const toUrlEntry = (baseUrl, item) =>
  [
    "  <url>",
    `    <loc>${escapeXml(`${baseUrl}${item.path}`)}</loc>`,
    item.lastmod ? `    <lastmod>${item.lastmod}</lastmod>` : "",
    `    <changefreq>${item.changefreq}</changefreq>`,
    `    <priority>${item.priority}</priority>`,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");

const send = (res, status, type, body) => {
  res.statusCode = status;
  res.setHeader("Content-Type", `${type}; charset=utf-8`);
  res.end(body);
  return { props: {} };
};

export default function SitemapXml() {
  return null;
}

export async function getServerSideProps({ res }) {
  let inventory;
  try {
    inventory = await fetchLiveSiteInventory();
  } catch {
    // 503 asks crawlers to come back later and is not cached.
    res.setHeader("Retry-After", "600");
    return send(res, 503, "text/plain", "Sitemap temporarily unavailable");
  }

  if (!inventory.enableDynamicSitemap) return send(res, 404, "text/plain", "Sitemap disabled");

  const { baseUrl, corePages, products, schemes, blogs } = inventory;
  const entries = [...corePages, ...products, ...schemes, ...blogs]
    .map((item) => toUrlEntry(baseUrl, item))
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`;

  // Short cache so that changes made in admin appear within minutes.
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=300");
  return send(res, 200, "application/xml", xml);
}
