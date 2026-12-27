import Link from "next/link";
import Seo from "@/layouts/seo";
import PageBanner from "@/components/global/page-banner";
import { CONTAINER_CLASS, SITEMAP_DATA } from "@/utils/const";
import { fetchLiveSiteInventory } from "@/utils/seo-sitemap";
import {
  HouseIcon,
  ZapIcon,
  LandmarkIcon,
  FileTextIcon,
  ArrowUpRightIcon,
} from "@animateicons/react/lucide";

export default function SitemapPage({ sections = [] }) {
  const { seo = {}, banner = {} } = SITEMAP_DATA || {};

  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
      />

      <PageBanner data={banner} />

      <section className="py-5 lg:py-10 bg-[#f8fafc] text-slate-800">
        <div className={CONTAINER_CLASS}>
          <div className="space-y-10">
            {sections.map((section) => {
              const Icon = section.id === "products" ? ZapIcon : section.id === "schemes" ? LandmarkIcon : section.id === "blogs" ? FileTextIcon : HouseIcon;
              return (
                <div key={section.id} className="space-y-5">
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#1b1969] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Icon size={20} className="text-amber-400" />
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-[#1b1969]">
                        {section.title}
                      </h2>
                    </div>

                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 border border-amber-300/50">
                      {section.items.length} {section.badge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {section.items.map((item, idx) => (
                      <Link
                        key={item.href || idx}
                        href={item.href}
                        className="group bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="text-sm sm:text-base font-bold text-[#1b1969] group-hover:text-amber-600 transition-colors leading-snug">
                              {item.title}
                            </h3>
                            <ArrowUpRightIcon
                              size={15}
                              className="text-slate-400 group-hover:text-amber-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-0.5"
                            />
                          </div>

                          {item.desc && (
                            <p className="text-xs text-slate-600 font-semibold leading-relaxed line-clamp-2 mb-3">
                              {item.desc}
                            </p>
                          )}
                        </div>

                        <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                          <span className="truncate group-hover:text-amber-600 text-slate-500 transition-colors font-mono">
                            {item.href}
                          </span>
                          {item.badge && (
                            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold shrink-0 ml-2">
                              {item.badge}
                            </span>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export async function getServerSideProps() {
  const inv = await fetchLiveSiteInventory();
  const sections = [
    {
      id: "core",
      title: "Core Website Pages",
      badge: "Pages",
      items: inv.corePages.map((p) => ({
        title: p.title,
        href: p.path,
        desc: p.desc,
        badge: "Page",
      })),
    },
    {
      id: "products",
      title: "Solar Power Products & Solutions",
      badge: "Systems",
      items: inv.products.map((p) => ({
        title: p.title,
        href: p.path,
        desc: p.desc,
        badge: "Product",
      })),
    },
    {
      id: "schemes",
      title: "Government Solar Subsidy Schemes",
      badge: "Schemes",
      items: inv.schemes.map((p) => ({
        title: p.title,
        href: p.path,
        desc: p.desc,
        badge: "Scheme",
      })),
    },
    {
      id: "blogs",
      title: "Solar Guides & Knowledge Base",
      badge: "Articles",
      items: inv.blogs.map((p) => ({
        title: p.title,
        href: p.path,
        desc: p.desc,
        badge: "Blog",
      })),
    },
  ].filter((s) => s.items.length > 0);

  return { props: { sections } };
}
