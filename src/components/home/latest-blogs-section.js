import React from "react";
import Link from "next/link";
import { CONTAINER_CLASS } from "@/utils/const";
import SectionHeading from "@/components/global/section-heading";
import RenderImage from "@/components/global/render-image";

const LatestBlogsSection = ({ data }) => {
  if (!data) return null;
  const rawList = Array.isArray(data.blogs) ? data.blogs : [];
  const blogList = rawList.filter(
    (item) => (item.status || "Published") === "Published"
  );
  if (blogList.length === 0) return null;

  const count = Number(data.count) || 3;

  return (
    <section
      id="news-blogs"
      suppressHydrationWarning
      className="py-6 sm:py-8 lg:py-10 bg-white text-slate-800"
    >
      <div className={CONTAINER_CLASS}>
        <SectionHeading
          tag_title={data.tag_title}
          title_dark={data.title_dark}
          title_light={data.title_light}
          desc={data.desc}
          align="left"
          mb="mb-6 sm:mb-8"
        />

        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${count >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            } gap-6 items-stretch`}
        >
          {blogList.map((item, idx) => {
            const blogTitle = item.title_dark
              ? `${item.title_dark} ${item.title_light || ""}`.trim()
              : item.title || "";
            return (
              <article
                key={item.id || item.slug_url || idx}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-52 sm:h-56 lg:h-60 w-full overflow-hidden bg-slate-100">
                  <RenderImage
                    fileKey={item.bg_img}
                    alt={blogTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="p-3 sm:p-5 flex flex-col flex-1 justify-between">
                  <div>
                    {item.date && (
                      <span className="block text-xs sm:text-sm text-slate-500 font-semibold mb-2.5">
                        {item.date}
                      </span>
                    )}

                    <h3 className="text-sm sm:text-base font-bold text-[#1b1969] leading-snug line-clamp-2 group-hover:text-amber-600 transition-colors">
                      <Link href={`/blogs/${item.slug_url}`}>
                        {item.title_dark ? (
                          <>
                            <span>{item.title_dark} </span>
                            <span className="text-amber-500">
                              {item.title_light}
                            </span>
                          </>
                        ) : (
                          blogTitle
                        )}
                      </Link>
                    </h3>
                  </div>

                  <div className="mt-3 pt-1">
                    <Link
                      href={`/blogs/${item.slug_url}`}
                      className="inline-block text-xs sm:text-sm font-semibold text-[#1b1969] hover:text-amber-600 underline decoration-2 underline-offset-4 transition-colors"
                    >
                      Read more
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LatestBlogsSection;
