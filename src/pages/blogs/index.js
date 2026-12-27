import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Seo from "@/layouts/seo";
import { getSeoProps } from "@/utils/seo";
import { CONTAINER_CLASS, PAGES_SLUG } from "@/utils/const";
import { getPage } from "@/api/pages";
import { getBlogs } from "@/api/blogs";
import {
  CalendarIcon,
  ClockIcon,
  ArrowUpRightIcon,
  SearchIcon,
  XIcon,
} from "@animateicons/react/lucide";

const RenderImage = dynamic(() => import("@/components/global/render-image"));
const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const SectionHeading = dynamic(() => import("@/components/global/section-heading"));
const Selector = dynamic(() => import("@/components/global/selector"));

export default function BlogsIndexPage({ blogs = [], pageData = null }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const list = Array.from(
      new Set((Array.isArray(blogs) ? blogs : []).map((b) => b?.category).filter(Boolean))
    );
    return ["All", ...list];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return (Array.isArray(blogs) ? blogs : []).filter((blog) => {
      const matchesCategory =
        selectedCategory === "All" || blog?.category === selectedCategory;
      const fullTitle = [blog?.title_dark, blog?.title_light].filter(Boolean).join(" ");
      const matchesSearch =
        query === "" ||
        fullTitle.toLowerCase().includes(query) ||
        blog?.desc?.toLowerCase().includes(query) ||
        blog?.tags?.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [blogs, selectedCategory, searchQuery]);

  return (
    <>
      <Seo {...getSeoProps(pageData)} />

      {pageData?.sectionStatus?.banner !== false && pageData?.banner && (
        <PageBanner
          data={{
            tag_title: pageData?.banner?.tag_title,
            title_dark: pageData?.banner?.title_dark,
            title_light: pageData?.banner?.title_light,
            desc: pageData?.banner?.desc,
            bgImage: pageData?.banner?.bg_img,
          }}
        />
      )}

      {pageData?.sectionStatus?.blogs !== false && (
        <section className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800">
          <div className={CONTAINER_CLASS}>
            {pageData?.blogs && (
              <SectionHeading
                tag_title={pageData?.blogs?.tag_title}
                title_dark={pageData?.blogs?.title_dark}
                title_light={pageData?.blogs?.title_light}
                desc={pageData?.blogs?.desc}
                align="left"
                mb="mb-6 sm:mb-8"
              />
            )}

            <div className="mb-8 bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 border-t-4 border-t-amber-400 shadow-xs space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <Selector
                    value={selectedCategory}
                    onChange={(val) => setSelectedCategory(val)}
                    options={categories.map((cat) => ({
                      label: cat === "All" ? "All Categories" : cat,
                      value: cat,
                    }))}
                    placeholder="All Categories"
                    searchable
                    className="w-full sm:w-64 lg:hidden"
                    triggerClassName="!rounded-xl !border-slate-200 !bg-slate-50 hover:!border-amber-400 !text-[#1b1969]"
                    ariaLabel="Filter blogs by category"
                  />

                  <div className="hidden lg:flex flex-wrap items-center gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer select-none border ${selectedCategory === cat
                          ? "bg-[#1b1969] text-amber-300 border-[#1b1969] shadow-xs"
                          : "bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-amber-50/70 hover:text-[#1b1969] hover:border-amber-300"
                          }`}
                      >
                        {cat === "All" ? "All Categories" : cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative w-full lg:w-80 shrink-0 group">
                  <SearchIcon
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder="Search solar guides, subsidies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#1b1969] focus:ring-2 focus:ring-amber-400/25 focus:bg-white text-[#1b1969] placeholder:text-slate-400 transition-all shadow-xs"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1b1969] p-0.5 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                      title="Clear search"
                    >
                      <XIcon size={14} />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs">
                <div className="flex flex-wrap items-center gap-2 font-semibold text-slate-500">
                  <span>
                    Showing{" "}
                    <strong className="text-[#1b1969] font-bold">
                      {filteredBlogs.length}
                    </strong>{" "}
                    of{" "}
                    <strong className="text-[#1b1969] font-bold">
                      {blogs.length}
                    </strong>{" "}
                    {blogs.length === 1 ? "article" : "articles"}
                  </span>
                  {selectedCategory !== "All" && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#1b1969]/5 text-[#1b1969] border border-[#1b1969]/15 font-bold">
                      {selectedCategory}
                    </span>
                  )}
                  {searchQuery && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-700 border border-amber-400/30 font-bold">
                      &ldquo;{searchQuery}&rdquo;
                    </span>
                  )}
                </div>
                {(selectedCategory !== "All" || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/80 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <XIcon size={12} />
                    Reset filters
                  </button>
                )}
              </div>
            </div>

            {filteredBlogs.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center my-8">
                <p className="text-base font-bold text-[#1b1969] mb-1">
                  No articles found
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  Try searching for other solar topics or reset the category filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-4 px-4 py-2 rounded-xl bg-[#1b1969] text-white text-xs font-bold hover:bg-amber-400 hover:text-[#1b1969] transition-colors"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
                {filteredBlogs.map((blog) => (
                  <Link
                    key={blog?.id ?? blog?.slug_url}
                    href={`${PAGES_SLUG.BLOGS}/${blog?.slug_url}`}
                    target="_blank"
                    className="group bg-white rounded-3xl border border-slate-200/90 hover:border-amber-400 hover:ring-1 hover:ring-amber-400/40 overflow-hidden shadow-xs hover:shadow-[0_12px_30px_-8px_rgba(245,158,11,0.28)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="relative aspect-[20/10] w-full overflow-hidden bg-slate-100">
                        <RenderImage
                          fileKey={blog?.bg_img}
                          alt={[blog?.title_dark, blog?.title_light].filter(Boolean).join(" ")}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        {blog?.category && (
                          <div className="absolute top-3 left-3 z-10">
                            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-[#1b1969]/90 group-hover:bg-transparent text-amber-300 backdrop-blur-md group-hover:backdrop-blur-none shadow-xs group-hover:shadow-none border border-white/10 group-hover:border-transparent transition-all duration-300 ease-out">
                              {blog?.category}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-3 sm:p-5 pb-2">
                        <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 mb-2.5">
                          {blog?.date && (
                            <span className="flex items-center gap-1.5">
                              <CalendarIcon
                                size={13}
                                className="text-amber-500"
                              />
                              {blog?.date}
                            </span>
                          )}
                          {blog?.read_time && (
                            <span className="flex items-center gap-1.5">
                              <ClockIcon size={13} className="text-slate-400" />
                              {blog?.read_time}
                            </span>
                          )}
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-[#1b1969] leading-snug line-clamp-2 mb-2 group-hover:text-amber-600 transition-colors">
                          {blog?.title_dark}
                          {blog?.title_dark && blog?.title_light ? " " : ""}
                          {blog?.title_light && (
                            <span className="text-amber-500">
                              {blog?.title_light}
                            </span>
                          )}
                        </h3>

                        {blog?.desc && (
                          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed line-clamp-3 mb-1 text-justify">
                            {blog?.desc}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-3 sm:p-5 pt-0 border-t border-slate-100/80 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500">
                        {blog?.author ? `By ${blog?.author}` : ""}
                      </span>

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1b1969] group-hover:text-amber-600 underline underline-offset-4 decoration-slate-300 group-hover:decoration-amber-500 transition-colors">
                        Read article
                        <ArrowUpRightIcon size={14} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )
            }

            {pageData?.cta && pageData?.sectionStatus?.cta !== false && (
              <div className="mt-8 sm:mt-12 bg-gradient-to-r from-[#101438] via-[#1b1969] to-[#26218c] text-white rounded-3xl p-3 sm:p-8 lg:p-10 relative overflow-hidden shadow-lg border border-amber-400/20">
                <div className="relative z-10">
                  <SectionHeading
                    tag_title={pageData?.cta?.tag_title}
                    title_dark={pageData?.cta?.title}
                    desc={pageData?.cta?.desc}
                    align="left"
                    mb="mb-4 sm:mb-6"
                    titleClassName="!text-white !text-xl sm:!text-3xl tracking-tight"
                    descClassName="!text-slate-200 !text-xs sm:!text-sm !font-medium !text-justify"
                  />
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                    {pageData?.cta?.primary_button_text && pageData?.cta?.primary_button_link && (
                      <Link
                        href={pageData?.cta?.primary_button_link}
                        className="px-3 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-amber-400 text-[#1b1969] hover:bg-white font-bold text-xs sm:text-sm text-center transition-all shadow-md"
                      >
                        {pageData?.cta?.primary_button_text}
                      </Link>
                    )}
                    {pageData?.cta?.secondary_button_text && pageData?.cta?.secondary_button_link && (
                      <Link
                        href={pageData?.cta?.secondary_button_link}
                        className="px-3 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm text-center transition-all"
                      >
                        {pageData?.cta?.secondary_button_text}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section >
      )}
    </>
  );
}

export async function getServerSideProps() {
  try {
    const [pageRes, listRes] = await Promise.all([getPage("blogs"), getBlogs()]);
    const pageData = pageRes?.data ?? null;
    if (pageData?.sectionStatus?.page === false) {
      return { notFound: true };
    }
    const allBlogs = listRes?.data?.data ?? [];

    return {
      props: {
        pageData,
        blogs: Array.isArray(allBlogs) ? allBlogs : [],
      },
    };
  } catch {
    return {
      props: {
        pageData: null,
        blogs: [],
      },
    };
  }
}
