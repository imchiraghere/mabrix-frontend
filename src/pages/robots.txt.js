import { getSettings } from "@/api/settings";
import { getCrawlSettings } from "@/utils/seo-sitemap";

export default function RobotsTxt() {
  return null;
}

export async function getServerSideProps({ res }) {
  let settings = null;
  try {
    settings = (await getSettings())?.data || null;
  } catch {
    // The defaults below are safe to serve, but must not be cached.
  }

  const { baseUrl, enableDynamicSitemap, disallowPaths } = getCrawlSettings(settings);
  const allDisallow = disallowPaths.some((p) => p === "/admin" || p === "/admin/")
    ? disallowPaths
    : [...disallowPaths, "/admin/"];
  const lines = ["User-agent: *", "Allow: /", ...allDisallow.map((path) => `Disallow: ${path}`)];
  if (enableDynamicSitemap) lines.push("", `Sitemap: ${baseUrl}/sitemap.xml`);

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    settings ? "public, s-maxage=300, stale-while-revalidate=300" : "no-store",
  );
  res.end(`${lines.join("\n")}\n`);

  return { props: {} };
}
