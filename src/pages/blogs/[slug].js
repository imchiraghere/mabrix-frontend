import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Seo from "@/layouts/seo";
import { buildBlogSchema, toIsoDay } from "@/utils/schema";
import { getSeoProps, getSiteUrl } from "@/utils/seo";
import { useSettings } from "@/utils/settings-context";
import { buildTrackedShareUrl } from "@/utils/utm";
import { trackEvent } from "@/utils/analytics";
import { CONTAINER_CLASS, PAGES_SLUG, SHARE_NETWORKS } from "@/utils/const";
import { getBlog } from "@/api/blogs";

const StructuredData = dynamic(() => import("@/components/global/structured-data"));
const PageBanner = dynamic(() => import("@/components/global/page-banner"));
const RenderImage = dynamic(() => import("@/components/global/render-image"));
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  CheckIcon,
  ShareIcon,
  CheckCheckIcon,
  CircleQuestionMarkIcon,
  SparklesIcon,
  PhoneIcon,
} from "@animateicons/react/lucide";

const hasHtmlText = (html) =>
  typeof html === "string" &&
  html.replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").trim() !== "";

const pickFilled = (source) =>
  Object.fromEntries(
    Object.entries(source || {}).filter(([, v]) =>
      typeof v === "string" ? v.trim() !== "" : v != null
    )
  );

export default function BlogDetailPage({
  blog,
  recentBlogs = [],
  sidebar_cta = null,
}) {
  const settings = useSettings();
  const [copied, setCopied] = useState(false);

  if (!blog) return null;

  const fullTitle = [blog?.title_dark, blog?.title_light].filter(Boolean).join(" ");
  const pagePath = `${PAGES_SLUG.BLOGS}/${blog?.slug_url}`;
  const cta = { ...sidebar_cta, ...pickFilled(blog?.sidebar_cta) };
  const ctaPhone = cta?.phone_number || settings?.header?.helplinePhone;

  const getTrackedBlogUrl = (network) =>
    buildTrackedShareUrl(`${getSiteUrl(settings)}${pagePath} `, {
      source: network,
      medium: settings?.seo?.utm?.defaultShareMedium || "social_share",
      campaign: blog?.slug_url,
    });

  const handleShare = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(getTrackedBlogUrl("copy_link"));
    trackEvent("social_share", {
      method: "copy_link",
      content_type: "blog",
      item_id: blog?.slug_url,
    });
    setCopied(true);
  };

  return (
    <>
      <Seo
        {...getSeoProps(blog, {
          title: `${fullTitle} | MABRIX Digital Connect`,
          description: blog?.desc,
          ogImage: blog?.bg_img,
        })}
        ogType="article"
        articlePublishedTime={toIsoDay(blog?.date) || blog?.created_at}
        articleModifiedTime={blog?.updated_at || blog?.created_at}
        articleAuthor={blog?.author}
        articleSection={blog?.category}
      />
      <StructuredData
        id="blog-schema"
        data={buildBlogSchema({ blog, fullTitle, pagePath, settings })}
      />

      <PageBanner
        data={{
          tag_title: blog?.tag_title,
          title_dark: blog?.title_dark,
          title_light: blog?.title_light,
          desc: blog?.desc,
          bgImage: blog?.bg_img,
          breadcrumb: [
            { label: blog?.labels?.breadcrumb_root || "Blogs", link: PAGES_SLUG.BLOGS },
            { label: fullTitle },
          ],
        }}
      />

      <article className="py-6 sm:py-8 lg:py-10 bg-[#f8fafc] text-slate-800">
        <div className={CONTAINER_CLASS}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
            <div className="lg:col-span-8 bg-white rounded-3xl p-3 sm:p-5 lg:p-6 border border-slate-200/90 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#1b1969] text-amber-400 flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                    <UserIcon size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-base font-bold text-[#1b1969] leading-tight">
                      {blog?.author}
                    </h4>
                    {blog?.author_role && (
                      <p className="text-[11px] sm:text-sm text-slate-600 font-semibold">
                        {blog?.author_role}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar whitespace-nowrap w-full sm:w-auto text-[11px] sm:text-xs font-semibold text-slate-500">
                  {blog?.date && (
                    <span className="flex items-center gap-1.5">
                      <CalendarIcon size={14} className="text-amber-500" />
                      {blog?.date}
                    </span>
                  )}
                  {blog?.read_time && (
                    <span className="flex items-center gap-1.5">
                      <ClockIcon size={14} className="text-slate-400" />
                      {blog?.read_time}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleShare}
                    onMouseLeave={() => setCopied(false)}
                    onBlur={() => setCopied(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-amber-400 bg-slate-50 hover:bg-amber-50 text-slate-700 text-xs font-bold transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <CheckCheckIcon size={13} className="text-emerald-600" />
                        <span className="text-emerald-700">
                          {blog?.labels?.copied || "Copied!"}
                        </span>
                      </>
                    ) : (
                      <>
                        <ShareIcon size={13} />
                        <span>{blog?.labels?.share || "Share"}</span>
                      </>
                    )}
                  </button>
                  <div className="inline-flex items-center gap-1">
                    {SHARE_NETWORKS.map(({ key, label, getHref }) => (
                      <a
                        key={key}
                        href={getHref(fullTitle, getTrackedBlogUrl(key))}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Share on ${label} `}
                        data-share
                        onClick={() =>
                          trackEvent("social_share", {
                            method: key,
                            content_type: "blog",
                            item_id: blog?.slug_url,
                          })
                        }
                        className="px-2 py-1.5 rounded-lg border border-slate-200 hover:border-amber-400 bg-white hover:bg-amber-50 text-slate-600 hover:text-amber-700 text-[11px] font-bold transition-colors"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {blog?.bg_img && (
                  <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70 my-3 sm:my-6 shadow-xs">
                    <RenderImage
                      fileKey={blog?.bg_img}
                      alt={fullTitle}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
              )}

                  {blog?.key_takeaways?.length > 0 && (
                      <div className="bg-amber-50/70 border-l-4 border-l-amber-500 border border-amber-200/80 rounded-2xl p-3 sm:p-5 lg:p-6 mb-3 sm:mb-6">
                        <h3 className="text-xs sm:text-sm font-bold text-[#1b1969] uppercase tracking-wider mb-3 flex items-center gap-2">
                          <SparklesIcon size={16} className="text-amber-600" />
                          {blog?.labels?.takeaways_heading || "Key Takeaways & Highlights"}
                        </h3>
                        <ul className="space-y-2.5">
                          {blog?.key_takeaways?.map((point, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed"
                            >
                              <CheckIcon className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
              )}

                      {blog?.overview && (
                          <div className="text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed mb-3 sm:mb-6 space-y-3 sm:space-y-4 text-justify">
                            <p>{blog?.overview}</p>
                          </div>
              )}

                          {hasHtmlText(blog?.content) && (
                            <div
                              className="blog-rich-content legal-rich text-xs sm:text-sm md:text-base text-slate-700 font-medium leading-relaxed text-justify mb-3 sm:mb-6"
                              dangerouslySetInnerHTML={{ __html: blog?.content }}
                            />
                          )}

                          {blog?.sections?.length > 0 && (
                              <div className="space-y-3 sm:space-y-6 mb-3 sm:mb-6">
                                {blog?.sections?.map((section, idx) => (
                                  <div key={idx} className="space-y-2.5 sm:space-y-3">
                                    {section?.heading && (
                                      <h3 className="text-base sm:text-lg md:text-xl font-bold text-[#1b1969] leading-snug">
                                        {section?.heading}
                                      </h3>
                                    )}
                                    {section?.content && (
                                      <p className="text-xs sm:text-sm md:text-base text-slate-600 font-medium leading-relaxed text-justify">
                                        {section?.content}
                                      </p>
                                    )}

                                    {(section?.table?.headers?.length > 0 || section?.table?.rows?.length > 0) && (
                                      <div className="my-4 overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
                                        <table className="w-full text-left text-xs sm:text-sm">
                                          {section?.table?.headers?.length > 0 && (
                                            <thead className="bg-[#1b1969] text-white">
                                              <tr>
                                                {section?.table?.headers?.map((h, hIdx) => (
                                                  <th key={hIdx} className="px-4 py-3 font-bold">
                                                    {h}
                                                  </th>
                                                ))}
                                              </tr>
                                            </thead>
                                          )}
                                          {section?.table?.rows?.length > 0 && (
                                            <tbody className="divide-y divide-slate-100 bg-white font-medium text-slate-700">
                                              {section?.table?.rows?.map((row, rIdx) => (
                                                <tr key={rIdx} className="hover:bg-slate-50">
                                                  {Array.isArray(row) &&
                                                    row.map((cell, cIdx) => (
                                                      <td
                                                        key={cIdx}
                                                        className={`px - 4 py - 3 ${cIdx === 1 ? "font-bold text-amber-600" : ""} `}
                                                      >
                                                        {cell}
                                                      </td>
                                                    ))}
                                                </tr>
                                              ))}
                                            </tbody>
                                          )}
                                        </table>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
              )}

                              {blog?.faq?.faq_cards?.length > 0 && (
                                  <div className="mt-3 pt-3 sm:mt-8 sm:pt-8 border-t border-slate-100">
                                    {blog?.faq?.tag_title && (
                                      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-400/15 text-amber-500 border border-amber-400/30 mb-2">
                                        {blog?.faq?.tag_title}
                                      </span>
                                    )}

                                    {(blog?.faq?.title_dark || blog?.faq?.title_light) && (
                                      <h3 className="text-base sm:text-lg md:text-xl font-bold text-[#1b1969] mb-1 flex items-start sm:items-center gap-2">
                                        <CircleQuestionMarkIcon
                                          size={20}
                                          className="text-amber-500 shrink-0 mt-0.5 sm:mt-0"
                                        />
                                        <span>
                                          {blog?.faq?.title_dark}
                                          {blog?.faq?.title_dark && blog?.faq?.title_light ? " " : ""}
                                          {blog?.faq?.title_light && (
                                            <span className="text-amber-500">{blog?.faq?.title_light}</span>
                                          )}
                                        </span>
                                      </h3>
                                    )}

                                    {blog?.faq?.desc && (
                                      <p className="text-xs sm:text-sm text-slate-500 font-medium mb-4 text-justify">
                                        {blog?.faq?.desc}
                                      </p>
                                    )}

                                    <div className="space-y-3 mt-4">
                                      {blog?.faq?.faq_cards?.map((faq, idx) => (
                                        <div
                                          key={faq?.id ?? idx}
                                          className="p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3 sm:gap-3.5"
                                        >
                                          <span className="w-7 h-7 rounded-lg bg-[#1b1969] text-amber-400 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                                            {idx + 1}
                                          </span>
                                          <div>
                                            <h4 className="text-xs sm:text-sm font-bold text-[#1b1969] mb-1.5">
                                              {faq?.questions}
                                            </h4>
                                            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed text-justify">
                                              {faq?.answer}
                                            </p>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
              )}

                                  {blog?.tags?.length > 0 && (
                <div className="mt-3 pt-3 sm:mt-6 sm:pt-4 border-t border-slate-300 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#1b1969] mr-1">
                    {blog?.labels?.tags_label || "Tags:"}
                  </span>
                  {blog?.tags?.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/60"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-4 sm:space-y-5 lg:sticky lg:top-28">
              {(cta?.tag_title || cta?.title || cta?.desc || cta?.button_text || ctaPhone) && (
                <div className="bg-gradient-to-br from-[#101438] via-[#1b1969] to-[#26218c] text-white rounded-3xl p-3 sm:p-6 shadow-lg border border-amber-400/20">
                  {cta?.tag_title && (
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 mb-3">
                      {cta?.tag_title}
                    </span>
                  )}
                  {cta?.title && (
                    <h4 className="text-lg sm:text-xl font-bold leading-tight mb-2">
                      {cta?.title}
                    </h4>
                  )}
                  {cta?.desc && (
                    <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed mb-5 text-justify">
                      {cta?.desc}
                    </p>
                  )}

                  <div className="space-y-3">
                    {cta?.button_text && (
                      <Link
                        href={cta?.button_link || PAGES_SLUG.CONTACT}
                        className="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl bg-amber-400 text-[#1b1969] hover:bg-white font-bold text-xs sm:text-sm transition-all shadow-md"
                      >
                        {cta?.button_text}
                      </Link>
                    )}
                    {ctaPhone && (
                      <a
                        href={`tel:${String(ctaPhone).replace(/[^\d+]/g, "")} `}
                        data-track-location="blog_sidebar"
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition-all"
                      >
                        <PhoneIcon size={14} className="text-amber-400 shrink-0" />
                        <span>{cta?.phone_text || `Call ${ctaPhone} `}</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {recentBlogs?.length > 0 && (
                <div className="bg-white rounded-3xl p-3 sm:p-4 border border-slate-200/90 shadow-xs">
                  <h4 className="text-sm lg:text-base font-bold text-[#1b1969] mb-4 pb-3 border-b border-slate-100">
                    {blog?.labels?.recent_heading || "Recent Articles"}
                  </h4>
                  <div className="space-y-4">
                    {
                      recentBlogs?.map((item) => (
                        <Link
                          key={item?.id ?? item?.slug_url}
                          href={`${PAGES_SLUG.BLOGS}/${item?.slug_url}`}
                          className="group flex items-start gap-3.5"
                        >
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200/70">
                            <RenderImage
                              fileKey={item?.bg_img}
                              alt={item?.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            {item?.date && (
                              <span className="block text-[11px] lg:text-sm font-semibold text-amber-600 mb-0.5">
                                {item?.date}
                              </span>
                            )}
                            <h5 className="text-xs sm:text-sm font-semibold text-[#1b1969] group-hover:text-amber-600 leading-snug line-clamp-2 transition-colors">
                              {item?.title}
                            </h5>
                          </div>
                        </Link>
                      ))
                    }
                  </div >
                </div >
              )}
            </aside >
          </div >
        </div >
      </article >
    </>
                  );
}

                  export async function getServerSideProps({params}) {
  const resolvedParams = params instanceof Promise ? await params : params;
                  const rawSlug = resolvedParams?.slug;

                  try {
    const res = await getBlog(rawSlug);
                  const data = res?.data;
                  const blog = data?.blog;

                  if (!blog) {
      return {notFound: true };
    }

                  return {
                    props: {
                    blog,
                    recentBlogs: Array.isArray(data?.recentBlogs) ? data.recentBlogs : [],
                  sidebar_cta: data?.sidebar_cta ?? null,
      },
    };
  } catch (error) {
    if (error?.response?.status === 404) return {notFound: true };
                  throw error;
  }
}
